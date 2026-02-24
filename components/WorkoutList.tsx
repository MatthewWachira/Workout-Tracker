// WorkoutList.tsx
// Displays a list of all workouts with favorite and delete options

import React, { useEffect, useState } from 'react';
import { Workout, FavoriteWorkout } from '../types/workout';
import {
  getWorkouts,
  deleteWorkout,
  getFavoriteWorkouts,
  addFavoriteWorkout,
  removeFavoriteWorkout
} from '../utils/localStorage';

interface WorkoutListProps {
  onSelectWorkout?: (workout: Workout) => void;
}

const WorkoutList: React.FC<WorkoutListProps> = ({ onSelectWorkout }) => {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [favoriteWorkouts, setFavoriteWorkouts] = useState<FavoriteWorkout[]>([]);

  useEffect(() => {
    setWorkouts(getWorkouts());
    setFavoriteWorkouts(getFavoriteWorkouts());
  }, []);

  const handleDelete = (id: string) => {
    deleteWorkout(id);
    setWorkouts(getWorkouts());
    setFavoriteWorkouts(getFavoriteWorkouts());
  };

  const isFavorite = (id: string) => favoriteWorkouts.some(fav => fav.id === id);

  const toggleFavorite = (workout: Workout) => {
    if (isFavorite(workout.id)) {
      removeFavoriteWorkout(workout.id);
    } else {
      addFavoriteWorkout({ id: workout.id, name: workout.name, exercises: workout.exercises });
    }
    setFavoriteWorkouts(getFavoriteWorkouts());
  };

  if (workouts.length === 0) {
    return <div className="text-center text-gray-500 mt-8">No workouts yet. Add one!</div>;
  }

  return (
    <div className="space-y-4 mt-6">
      {workouts.map(workout => (
        <div key={workout.id} className="flex items-center justify-between bg-white rounded shadow p-4">
          <div className="flex flex-col cursor-pointer" onClick={() => onSelectWorkout?.(workout)}>
            <span className="font-semibold text-lg">{workout.name}</span>
            <span className="text-sm text-gray-400">{workout.date}</span>
          </div>
          <div className="flex items-center space-x-3">
            <button
              aria-label={isFavorite(workout.id) ? 'Unfavorite' : 'Favorite'}
              onClick={() => toggleFavorite(workout)}
              className="focus:outline-none"
            >
              <span className={isFavorite(workout.id) ? 'text-red-500' : 'text-gray-300'}>
                {isFavorite(workout.id) ? '♥' : '♡'}
              </span>
            </button>
            <button
              aria-label="Delete"
              onClick={() => handleDelete(workout.id)}
              className="text-red-400 hover:text-red-600 focus:outline-none"
            >
              🗑
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WorkoutList;
