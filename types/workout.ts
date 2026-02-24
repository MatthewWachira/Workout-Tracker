//Interfaces for workout data
export interface Set {
  id: string;
  reps: number;
  weight: number;
}

export interface Exercise {
  id: string;
  name: string;
  sets: Set[];
}

export interface Workout {
  id: string;
  name: string;
  date: string;
  exercises: Exercise[];
}

//Interface for a favorite exercise list.
//It's separate from the exercises
export interface FavoriteExercise {
  id: string;
  name: string;
}

// Interface for a favorite workout (global list, not tied to a specific workout session)
export interface FavoriteWorkout {
  id: string;
  name: string;
  exercises: Exercise[];
}
