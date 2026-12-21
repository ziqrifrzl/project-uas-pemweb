import { seedArticles, seedLocations, seedTutorials } from "./seed-data";
import { getSupabaseClient } from "./supabase";
import type { Article, Tutorial, WasteLocation } from "./types";

export async function getArticles(): Promise<Article[]> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return seedArticles;
  }

  const { data, error } = await supabase.from("articles").select("*");
  if (error) {
    throw new Error(`Gagal memuat artikel: ${error.message}`);
  }

  return (data as Article[]) ?? [];
}

export async function getArticleById(id: string): Promise<Article | null> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return seedArticles.find((article) => article.id === id) ?? null;
  }

  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`Gagal memuat artikel: ${error.message}`);
  }

  return (data as Article | null) ?? null;
}

export async function getTutorials(): Promise<Tutorial[]> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return seedTutorials;
  }

  const { data, error } = await supabase.from("tutorials").select("*");
  if (error) {
    throw new Error(`Gagal memuat tutorial: ${error.message}`);
  }

  return (data as Tutorial[]) ?? [];
}

export async function getTutorialById(id: string): Promise<Tutorial | null> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return seedTutorials.find((tutorial) => tutorial.id === id) ?? null;
  }

  const { data, error } = await supabase
    .from("tutorials")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`Gagal memuat tutorial: ${error.message}`);
  }

  return (data as Tutorial | null) ?? null;
}

export async function getLocations(): Promise<WasteLocation[]> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return seedLocations;
  }

  const { data, error } = await supabase.from("locations").select("*");
  if (error) {
    throw new Error(`Gagal memuat lokasi: ${error.message}`);
  }

  return (data as WasteLocation[]) ?? [];
}
