import { Workout, FavoriteExercise, FavoriteWorkout } from '../types/workout';

const STORAGE_KEY = 'workouts';

const FAVORITES_KEY = 'favoriteExercises'; // Key for storing favorite exercises

const FAVORITE_WORKOUTS_KEY = 'favoriteWorkouts'; // Key for storing favorite workouts

export function getWorkouts(): Workout[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

// Get all favorite exercises from localStorage
export function getFavorites(): FavoriteExercise[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(FAVORITES_KEY);
  return data ? JSON.parse(data) : [];
}

// Save the array of favorite exercises to localStorage
export function saveFavorites(favorites: FavoriteExercise[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

// Add a new favorite exercise
export function addFavorite(exercise: FavoriteExercise): void {
  const favorites = getFavorites();
  // Avoid duplicates
  if (!favorites.some(f => f.id === exercise.id)) {
    favorites.push(exercise);
    saveFavorites(favorites);
  }
}

// Remove a favorite exercise by id
export function removeFavorite(id: string): void {
  const favorites = getFavorites().filter(f => f.id !== id);
  saveFavorites(favorites);
}

// Get all favorite workouts from localStorage
export function getFavoriteWorkouts(): FavoriteWorkout[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(FAVORITE_WORKOUTS_KEY);
  return data ? JSON.parse(data) : [];
}

// Save the array of favorite workouts to localStorage
export function saveFavoriteWorkouts(favorites: FavoriteWorkout[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(FAVORITE_WORKOUTS_KEY, JSON.stringify(favorites));
}

// Add a new favorite workout
export function addFavoriteWorkout(workout: FavoriteWorkout): void {
  const favorites = getFavoriteWorkouts();
  // Avoid duplicates
  if (!favorites.some(f => f.id === workout.id)) {
    favorites.push(workout);
    saveFavoriteWorkouts(favorites);
  }
}

// Remove a favorite workout by id
export function removeFavoriteWorkout(id: string): void {
  const favorites = getFavoriteWorkouts().filter(f => f.id !== id);
  saveFavoriteWorkouts(favorites);
}

export function saveWorkouts(workouts: Workout[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
}

export function addWorkout(workout: Workout): void {
  const workouts = getWorkouts();
  workouts.push(workout);
  saveWorkouts(workouts);
}

export function deleteWorkout(id: string): void {
  const workouts = getWorkouts().filter(w => w.id !== id);
  saveWorkouts(workouts);
}
