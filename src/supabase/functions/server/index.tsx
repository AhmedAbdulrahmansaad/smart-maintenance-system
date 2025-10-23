import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

app.use('*', cors());
app.use('*', logger(console.log));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// Helper function to generate UUIDs
function generateId(): string {
  return crypto.randomUUID();
}

// Helper function to get user from access token
async function getUserFromToken(accessToken: string | null) {
  if (!accessToken) {
    return { user: null, error: 'No access token provided' };
  }
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  return { user, error };
}

// Sign up endpoint
app.post('/make-server-ed1f4925/signup', async (c) => {
  try {
    const { email, password, fullName, username, role } = await c.req.json();

    // Create user in Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Auto-confirm since email server isn't configured
      user_metadata: { full_name: fullName }
    });

    if (authError) {
      console.log('Auth error during signup:', authError);
      return c.json({ error: authError.message }, 400);
    }

    // Create profile in KV store
    const profile = {
      id: authData.user.id,
      username,
      full_name: fullName,
      role: role || 'staff',
      created_at: new Date().toISOString()
    };

    await kv.set(`profile:${authData.user.id}`, profile);
    
    // Create index for listing all profiles
    const allProfiles = await kv.get('all_profiles') || [];
    allProfiles.push(authData.user.id);
    await kv.set('all_profiles', allProfiles);

    return c.json({ user: authData.user, profile }, 201);
  } catch (error) {
    console.log('Error during signup:', error);
    return c.json({ error: 'Internal server error during signup' }, 500);
  }
});

// Get current user profile
app.get('/make-server-ed1f4925/profile', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { user, error } = await getUserFromToken(accessToken);

    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const profile = await kv.get(`profile:${user.id}`);
    
    if (!profile) {
      return c.json({ error: 'Profile not found' }, 404);
    }

    return c.json({ profile });
  } catch (error) {
    console.log('Error fetching profile:', error);
    return c.json({ error: 'Internal server error fetching profile' }, 500);
  }
});

// Get all engineers (for assignment)
app.get('/make-server-ed1f4925/engineers', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { user, error } = await getUserFromToken(accessToken);

    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const allProfileIds = await kv.get('all_profiles') || [];
    const engineers = [];

    for (const profileId of allProfileIds) {
      const profile = await kv.get(`profile:${profileId}`);
      if (profile && (profile.role === 'engineer' || profile.role === 'manager')) {
        engineers.push(profile);
      }
    }

    return c.json({ engineers });
  } catch (error) {
    console.log('Error fetching engineers:', error);
    return c.json({ error: 'Internal server error fetching engineers' }, 500);
  }
});

// Create maintenance request
app.post('/make-server-ed1f4925/maintenance-requests', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { user, error } = await getUserFromToken(accessToken);

    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { title, description, priority, location, asset_type } = await c.req.json();

    const requestId = generateId();
    const now = new Date().toISOString();

    const request = {
      id: requestId,
      title,
      description,
      status: 'new',
      priority: priority || 'medium',
      location,
      asset_type,
      reported_by: user.id,
      assigned_to: null,
      created_at: now,
      updated_at: now
    };

    await kv.set(`maintenance_request:${requestId}`, request);

    // Add to all requests index
    const allRequests = await kv.get('all_maintenance_requests') || [];
    allRequests.push(requestId);
    await kv.set('all_maintenance_requests', allRequests);

    // Add to user's requests
    const userRequests = await kv.get(`user_requests:${user.id}`) || [];
    userRequests.push(requestId);
    await kv.set(`user_requests:${user.id}`, userRequests);

    // Create log entry
    const logId = generateId();
    const log = {
      id: logId,
      request_id: requestId,
      action: 'created',
      old_status: null,
      new_status: 'new',
      performed_by: user.id,
      created_at: now
    };
    await kv.set(`maintenance_log:${logId}`, log);

    // Add to request logs index
    await kv.set(`request_logs:${requestId}`, [logId]);

    return c.json({ request }, 201);
  } catch (error) {
    console.log('Error creating maintenance request:', error);
    return c.json({ error: 'Internal server error creating request' }, 500);
  }
});

// Get all maintenance requests
app.get('/make-server-ed1f4925/maintenance-requests', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { user, error } = await getUserFromToken(accessToken);

    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const profile = await kv.get(`profile:${user.id}`);
    const allRequestIds = await kv.get('all_maintenance_requests') || [];
    const requests = [];

    for (const requestId of allRequestIds) {
      const request = await kv.get(`maintenance_request:${requestId}`);
      if (request) {
        // Add reporter info
        const reporter = await kv.get(`profile:${request.reported_by}`);
        request.reporter = reporter;

        // Add assignee info if assigned
        if (request.assigned_to) {
          const assignee = await kv.get(`profile:${request.assigned_to}`);
          request.assignee = assignee;
        }

        // Filter based on role
        if (profile.role === 'staff') {
          // Staff can only see their own requests
          if (request.reported_by === user.id) {
            requests.push(request);
          }
        } else if (profile.role === 'engineer') {
          // Engineers see assigned requests and unassigned ones
          if (request.assigned_to === user.id || request.assigned_to === null) {
            requests.push(request);
          }
        } else {
          // Managers see all
          requests.push(request);
        }
      }
    }

    // Sort by created_at descending
    requests.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    return c.json({ requests });
  } catch (error) {
    console.log('Error fetching maintenance requests:', error);
    return c.json({ error: 'Internal server error fetching requests' }, 500);
  }
});

// Get single maintenance request
app.get('/make-server-ed1f4925/maintenance-requests/:id', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { user, error } = await getUserFromToken(accessToken);

    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const requestId = c.req.param('id');
    const request = await kv.get(`maintenance_request:${requestId}`);

    if (!request) {
      return c.json({ error: 'Request not found' }, 404);
    }

    // Add reporter info
    const reporter = await kv.get(`profile:${request.reported_by}`);
    request.reporter = reporter;

    // Add assignee info if assigned
    if (request.assigned_to) {
      const assignee = await kv.get(`profile:${request.assigned_to}`);
      request.assignee = assignee;
    }

    // Get logs
    const logIds = await kv.get(`request_logs:${requestId}`) || [];
    const logs = [];
    for (const logId of logIds) {
      const log = await kv.get(`maintenance_log:${logId}`);
      if (log) {
        const performer = await kv.get(`profile:${log.performed_by}`);
        log.performer = performer;
        logs.push(log);
      }
    }
    request.logs = logs.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    return c.json({ request });
  } catch (error) {
    console.log('Error fetching maintenance request:', error);
    return c.json({ error: 'Internal server error fetching request' }, 500);
  }
});

// Assign maintenance request
app.post('/make-server-ed1f4925/assign-request', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { user, error } = await getUserFromToken(accessToken);

    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { requestId, engineerId } = await c.req.json();

    const request = await kv.get(`maintenance_request:${requestId}`);
    if (!request) {
      return c.json({ error: 'Request not found' }, 404);
    }

    const oldAssignedTo = request.assigned_to;
    request.assigned_to = engineerId;
    request.status = 'assigned';
    request.updated_at = new Date().toISOString();

    await kv.set(`maintenance_request:${requestId}`, request);

    // Create log
    const logId = generateId();
    const log = {
      id: logId,
      request_id: requestId,
      action: 'assigned',
      old_status: request.status === 'new' ? 'new' : request.status,
      new_status: 'assigned',
      performed_by: user.id,
      created_at: new Date().toISOString()
    };
    await kv.set(`maintenance_log:${logId}`, log);

    const requestLogs = await kv.get(`request_logs:${requestId}`) || [];
    requestLogs.push(logId);
    await kv.set(`request_logs:${requestId}`, requestLogs);

    // Create notification for assigned engineer
    const notificationId = generateId();
    const notification = {
      id: notificationId,
      user_id: engineerId,
      title: 'New Assignment',
      message: `You have been assigned to: ${request.title}`,
      read: false,
      created_at: new Date().toISOString()
    };
    await kv.set(`notification:${notificationId}`, notification);

    const userNotifications = await kv.get(`user_notifications:${engineerId}`) || [];
    userNotifications.push(notificationId);
    await kv.set(`user_notifications:${engineerId}`, userNotifications);

    return c.json({ request });
  } catch (error) {
    console.log('Error assigning request:', error);
    return c.json({ error: 'Internal server error assigning request' }, 500);
  }
});

// Update maintenance request status
app.post('/make-server-ed1f4925/update-status', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { user, error } = await getUserFromToken(accessToken);

    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { requestId, status, comment } = await c.req.json();

    const request = await kv.get(`maintenance_request:${requestId}`);
    if (!request) {
      return c.json({ error: 'Request not found' }, 404);
    }

    const oldStatus = request.status;
    request.status = status;
    request.updated_at = new Date().toISOString();

    await kv.set(`maintenance_request:${requestId}`, request);

    // Create log
    const logId = generateId();
    const log = {
      id: logId,
      request_id: requestId,
      action: 'status_changed',
      old_status: oldStatus,
      new_status: status,
      comment: comment || null,
      performed_by: user.id,
      created_at: new Date().toISOString()
    };
    await kv.set(`maintenance_log:${logId}`, log);

    const requestLogs = await kv.get(`request_logs:${requestId}`) || [];
    requestLogs.push(logId);
    await kv.set(`request_logs:${requestId}`, requestLogs);

    // Create notification for reporter
    const notificationId = generateId();
    const notification = {
      id: notificationId,
      user_id: request.reported_by,
      title: 'Request Status Updated',
      message: `Your request "${request.title}" status changed to: ${status}`,
      read: false,
      created_at: new Date().toISOString()
    };
    await kv.set(`notification:${notificationId}`, notification);

    const userNotifications = await kv.get(`user_notifications:${request.reported_by}`) || [];
    userNotifications.push(notificationId);
    await kv.set(`user_notifications:${request.reported_by}`, userNotifications);

    return c.json({ request });
  } catch (error) {
    console.log('Error updating request status:', error);
    return c.json({ error: 'Internal server error updating status' }, 500);
  }
});

// Get notifications
app.get('/make-server-ed1f4925/notifications', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { user, error } = await getUserFromToken(accessToken);

    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const notificationIds = await kv.get(`user_notifications:${user.id}`) || [];
    const notifications = [];

    for (const notificationId of notificationIds) {
      const notification = await kv.get(`notification:${notificationId}`);
      if (notification) {
        notifications.push(notification);
      }
    }

    // Sort by created_at descending
    notifications.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    return c.json({ notifications });
  } catch (error) {
    console.log('Error fetching notifications:', error);
    return c.json({ error: 'Internal server error fetching notifications' }, 500);
  }
});

// Mark notification as read
app.post('/make-server-ed1f4925/notifications/:id/read', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { user, error } = await getUserFromToken(accessToken);

    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const notificationId = c.req.param('id');
    const notification = await kv.get(`notification:${notificationId}`);

    if (!notification) {
      return c.json({ error: 'Notification not found' }, 404);
    }

    if (notification.user_id !== user.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    notification.read = true;
    await kv.set(`notification:${notificationId}`, notification);

    return c.json({ notification });
  } catch (error) {
    console.log('Error marking notification as read:', error);
    return c.json({ error: 'Internal server error marking notification as read' }, 500);
  }
});

// Get analytics/reports
app.get('/make-server-ed1f4925/reports', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { user, error } = await getUserFromToken(accessToken);

    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const profile = await kv.get(`profile:${user.id}`);
    if (profile.role !== 'manager') {
      return c.json({ error: 'Unauthorized - Manager access required' }, 403);
    }

    const allRequestIds = await kv.get('all_maintenance_requests') || [];
    const requests = [];

    for (const requestId of allRequestIds) {
      const request = await kv.get(`maintenance_request:${requestId}`);
      if (request) {
        requests.push(request);
      }
    }

    // Calculate statistics
    const stats = {
      total: requests.length,
      new: requests.filter(r => r.status === 'new').length,
      assigned: requests.filter(r => r.status === 'assigned').length,
      in_progress: requests.filter(r => r.status === 'in_progress').length,
      completed: requests.filter(r => r.status === 'completed').length,
      high_priority: requests.filter(r => r.priority === 'high').length,
      medium_priority: requests.filter(r => r.priority === 'medium').length,
      low_priority: requests.filter(r => r.priority === 'low').length,
    };

    // Group by asset type
    const byAssetType = {};
    requests.forEach(r => {
      if (!byAssetType[r.asset_type]) {
        byAssetType[r.asset_type] = 0;
      }
      byAssetType[r.asset_type]++;
    });

    // Group by location
    const byLocation = {};
    requests.forEach(r => {
      if (!byLocation[r.location]) {
        byLocation[r.location] = 0;
      }
      byLocation[r.location]++;
    });

    // Recent requests
    const recentRequests = requests
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 10);

    return c.json({ 
      stats, 
      byAssetType, 
      byLocation,
      recentRequests 
    });
  } catch (error) {
    console.log('Error fetching reports:', error);
    return c.json({ error: 'Internal server error fetching reports' }, 500);
  }
});

Deno.serve(app.fetch);
