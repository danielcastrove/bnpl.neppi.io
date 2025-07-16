
import {create} from 'zustand';

// Definimos la interfaz para el estado de autenticación
interface AuthState {
  isLoading: boolean;
  error: string | null;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

/**
 * @store useAuthStore
 * @description Store de Zustand para gestionar el estado de la UI durante la autenticación.
 */
export const useAuthStore = create<AuthState>((set) => ({
  isLoading: false,
  error: null,
  
  /**
   * @function setIsLoading
   * @description Actualiza el estado de carga.
   * @param {boolean} loading - El nuevo estado de carga.
   */
  setIsLoading: (loading) => set({ isLoading: loading }),

  /**
   * @function setError
   * @description Actualiza el mensaje de error.
   * @param {string | null} error - El nuevo mensaje de error.
   */
  setError: (error) => set({ error: error }),

  /**
   * @function reset
   * @description Resetea el estado a sus valores iniciales.
   */
  reset: () => set({ isLoading: false, error: null }),
}));
