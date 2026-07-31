import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Mock client implementation for local preview when no keys are supplied
class MockSupabaseAuth {
  private listeners: Array<(event: string, session: any) => void> = [];

  constructor() {
    if (typeof window !== 'undefined') {
      const activeSession = localStorage.getItem('pk-mock-session');
      if (activeSession) {
        setTimeout(() => {
          this.trigger('SIGNED_IN', JSON.parse(activeSession));
        }, 100);
      }
    }
  }

  onAuthStateChange(callback: (event: string, session: any) => void) {
    this.listeners.push(callback);
    
    // Initial sync callback
    const activeSession = this.getSessionSync();
    setTimeout(() => {
      callback(activeSession ? 'SIGNED_IN' : 'SIGNED_OUT', activeSession);
    }, 0);

    return {
      data: {
        subscription: {
          unsubscribe: () => {
            this.listeners = this.listeners.filter(l => l !== callback);
          }
        }
      }
    };
  }

  private trigger(event: string, session: any) {
    this.listeners.forEach(callback => {
      try {
        callback(event, session);
      } catch (e) {
        console.error('Auth listener error:', e);
      }
    });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('auth-status-updated'));
    }
  }

  private getSessionSync() {
    if (typeof window === 'undefined') return null;
    const session = localStorage.getItem('pk-mock-session');
    return session ? JSON.parse(session) : null;
  }

  async getSession() {
    const session = this.getSessionSync();
    return { data: { session }, error: null };
  }

  async signUp({ email, password }: any) {
    if (!email || !password) {
      return { data: { user: null, session: null }, error: { message: 'Email and password are required.' } };
    }
    
    const users = JSON.parse(localStorage.getItem('pk-mock-users') || '[]');
    if (users.find((u: any) => u.email === email)) {
      return { data: { user: null, session: null }, error: { message: 'User already exists.' } };
    }

    const newUser = { id: `mock-user-${Math.random().toString(36).substring(2, 11)}`, email };
    users.push({ ...newUser, password });
    localStorage.setItem('pk-mock-users', JSON.stringify(users));

    const mockSession = {
      user: newUser,
      expires_at: Math.floor(Date.now() / 1000) + 3600,
    };
    localStorage.setItem('pk-mock-session', JSON.stringify(mockSession));
    this.trigger('SIGNED_IN', mockSession);

    return { data: { user: newUser, session: mockSession }, error: null };
  }

  async signInWithPassword({ email, password }: any) {
    if (!email || !password) {
      return { data: { user: null, session: null }, error: { message: 'Email and password are required.' } };
    }

    const users = JSON.parse(localStorage.getItem('pk-mock-users') || '[]');
    const matched = users.find((u: any) => u.email === email && u.password === password);
    
    if (!matched) {
      return { data: { user: null, session: null }, error: { message: 'Invalid email or password.' } };
    }

    const user = { id: matched.id, email: matched.email };
    const mockSession = {
      user,
      expires_at: Math.floor(Date.now() / 1000) + 3600,
    };
    localStorage.setItem('pk-mock-session', JSON.stringify(mockSession));
    this.trigger('SIGNED_IN', mockSession);

    return { data: { user, session: mockSession }, error: null };
  }

  async signOut() {
    localStorage.removeItem('pk-mock-session');
    this.trigger('SIGNED_OUT', null);
    return { error: null };
  }

  async resetPasswordForEmail(email: string) {
    if (!email) {
      return { data: null, error: { message: 'Email is required.' } };
    }
    const users = JSON.parse(localStorage.getItem('pk-mock-users') || '[]');
    const matched = users.find((u: any) => u.email === email);
    if (!matched) {
      return { data: null, error: { message: 'Email address not registered.' } };
    }
    return { data: {}, error: null };
  }
}

// Export mock or real client depending on environment keys
export const supabase = (supabaseUrl && supabaseAnonKey)
  ? createClient(supabaseUrl, supabaseAnonKey)
  : (new class {
      auth = new MockSupabaseAuth();
    });
