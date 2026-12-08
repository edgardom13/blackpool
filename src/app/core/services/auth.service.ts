import { Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private user$ = new BehaviorSubject<any>(null);
  currentUser$ = this.user$.asObservable();

  constructor(
    private supabaseService: SupabaseService,
    private router: Router
  ) {
    this.checkUser();
  }

  private checkUser() {
    const supabase = this.supabaseService.getClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      this.user$.next(session?.user ?? null);
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      this.user$.next(session?.user ?? null);
    });
  }

  async signUp(email: string, password: string, fullName: string) {
    const supabase = this.supabaseService.getClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName }
      }
    });
    return { data, error };
  }

  async signIn(email: string, password: string) {
    const supabase = this.supabaseService.getClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (!error) {
      this.router.navigate(['/']);
    }
    return { data, error };
  }

  async signOut() {
    const supabase = this.supabaseService.getClient();
    await supabase.auth.signOut();
    this.router.navigate(['/dashboard']);
  }

  async getUserProfile() {
    const supabase = this.supabaseService.getClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      return data;
    }
    return null;
  }
}

