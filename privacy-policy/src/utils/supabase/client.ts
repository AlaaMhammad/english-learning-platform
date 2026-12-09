import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './info';

const supabaseUrl = `https://${projectId}.supabase.co`;

export const supabase = createClient(supabaseUrl, publicAnonKey);

export type UserProfile = {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
};

export type GameScores = {
  wordMatch: number;
  fillBlank: number;
  translation: number;
  letterScramble: number;
};
