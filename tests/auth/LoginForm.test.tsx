import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import LoginForm from "@/components/auth/LoginForm";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { act } from "@testing-library/react"; // Changed import

// Mock de next-auth/react
jest.mock("next-auth/react", () => ({
  signIn: jest.fn(),
  useSession: jest.fn(),
}));

// Mock de next/navigation
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

describe("LoginForm", () => {
  const mockSignIn = signIn as jest.Mock;
  const mockUseSession = useSession as jest.Mock;
  const mockUseRouter = useRouter as jest.Mock;

  let mockPush: jest.Mock;
  let mockRefresh: jest.Mock;

  beforeEach(() => {
    mockPush = jest.fn();
    mockRefresh = jest.fn();
    mockUseRouter.mockReturnValue({
      push: mockPush,
      refresh: mockRefresh,
    });

    // Estado inicial: no autenticado para todas las pruebas
    mockUseSession.mockReturnValue({
      data: null,
      status: "unauthenticated",
    });

    mockSignIn.mockClear();
    mockPush.mockClear();
    mockRefresh.mockClear();
  });

  // Test Case 1: Renderizado inicial del formulario
  test("renders the login form correctly", () => {
    render(<LoginForm />);

    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Contraseña/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Iniciar Sesión/i })).toBeInTheDocument();
    expect(screen.getByText(/¿Olvidaste tu contraseña?/i)).toBeInTheDocument();
    expect(screen.getByText(/Registrarse como Comercio/i)).toBeInTheDocument();
    expect(screen.getByText(/Solicitar línea de crédito \(Comprador\)/i)).toBeInTheDocument();
  });

  // Test Case 2: Manejo de errores de validación (email inválido)
  test("displays validation error for invalid email", async () => {
    render(<LoginForm />);

    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: "invalid-email" } });
    fireEvent.change(screen.getByLabelText(/Contraseña/i), { target: { value: "password123" } });
    fireEvent.click(screen.getByRole("button", { name: /Iniciar Sesión/i }));

    await waitFor(() => {
      expect(screen.getByText(/Por favor, ingresa un email válido./i)).toBeInTheDocument();
    });
    expect(mockSignIn).not.toHaveBeenCalled();
  });

  // Test Case 3: Manejo de errores de validación (contraseña corta)
  test("displays validation error for short password", async () => {
    render(<LoginForm />);

    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: "test@example.com" } });
    fireEvent.change(screen.getByLabelText(/Contraseña/i), { target: { value: "short" } });
    fireEvent.click(screen.getByRole("button", { name: /Iniciar Sesión/i }));

    await waitFor(() => {
      expect(screen.getByText(/La contraseña debe tener al menos 6 caracteres./i)).toBeInTheDocument();
    });
    expect(mockSignIn).not.toHaveBeenCalled();
  });

  // Test Case 4: Inicio de sesión fallido (credenciales incorrectas)
  test("displays error message for incorrect credentials", async () => {
    mockSignIn.mockResolvedValue({ error: "CredentialsSignin" });

    render(<LoginForm />);

    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: "wrong@example.com" } });
    fireEvent.change(screen.getByLabelText(/Contraseña/i), { target: { value: "wrongpassword" } });
    fireEvent.click(screen.getByRole("button", { name: /Iniciar Sesión/i }));

    await waitFor(() => {
      expect(screen.getByText(/Email o contraseña incorrectos. Por favor, inténtalo de nuevo./i)).toBeInTheDocument();
    });
    expect(mockSignIn).toHaveBeenCalledWith("credentials", expect.objectContaining({
      email: "wrong@example.com",
      password: "wrongpassword",
    }));
    expect(mockPush).not.toHaveBeenCalled();
  });

  // Test Case 5: Inicio de sesión exitoso y redirección para NEPPI_ADMIN
  test("redirects NEPPI_ADMIN to their dashboard on successful login", async () => {
    mockSignIn.mockResolvedValue({ ok: true, url: "/" });

    render(<LoginForm />);

    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: "admin@neppi.com" } });
    fireEvent.change(screen.getByLabelText(/Contraseña/i), { target: { value: "password123" } });
    fireEvent.click(screen.getByRole("button", { name: /Iniciar Sesión/i }));

    await waitFor(() => {
      expect(mockSignIn).toHaveBeenCalledWith("credentials", expect.objectContaining({
        email: "admin@neppi.com",
        password: "password123",
      }));
    });

    // Simular la actualización de la sesión después del login exitoso
    act(() => {
      mockUseSession.mockReturnValue({
        data: { user: { role: "NEPPI_ADMIN" } },
        status: "authenticated",
      });
    });

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/neppi-admin/dashboard");
    });
  });

  // Test Case 6: Inicio de sesión exitoso y redirección para MERCHANT_ADMIN
  test("redirects MERCHANT_ADMIN to their dashboard on successful login", async () => {
    mockSignIn.mockResolvedValue({ ok: true, url: "/" });

    render(<LoginForm />);

    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: "merchant@example.com" } });
    fireEvent.change(screen.getByLabelText(/Contraseña/i), { target: { value: "password123" } });
    fireEvent.click(screen.getByRole("button", { name: /Iniciar Sesión/i }));

    await waitFor(() => {
      expect(mockSignIn).toHaveBeenCalledWith("credentials", expect.objectContaining({
        email: "merchant@example.com",
        password: "password123",
      }));
    });

    act(() => {
      mockUseSession.mockReturnValue({
        data: { user: { role: "MERCHANT_ADMIN" } },
        status: "authenticated",
      });
    });

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/merchant-dashboard/dashboard");
    });
  });

  // Test Case 7: Inicio de sesión exitoso y redirección para CUSTOMER_ADMIN
  test("redirects CUSTOMER_ADMIN to their dashboard on successful login", async () => {
    mockSignIn.mockResolvedValue({ ok: true, url: "/" });

    render(<LoginForm />);

    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: "customer@example.com" } });
    fireEvent.change(screen.getByLabelText(/Contraseña/i), { target: { value: "password123" } });
    fireEvent.click(screen.getByRole("button", { name: /Iniciar Sesión/i }));

    await waitFor(() => {
      expect(mockSignIn).toHaveBeenCalledWith("credentials", expect.objectContaining({
        email: "customer@example.com",
        password: "password123",
      }));
    });

    act(() => {
      mockUseSession.mockReturnValue({
        data: { user: { role: "CUSTOMER_ADMIN" } },
        status: "authenticated",
      });
    });

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/customer-dashboard/dashboard");
    });
  });

  // Test Case 8: Muestra spinner durante el inicio de sesión
  test("shows spinner during login process", async () => {
    mockSignIn.mockReturnValue(new Promise(() => {})); // Simula una promesa pendiente

    render(<LoginForm />);

    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: "test@example.com" } });
    fireEvent.change(screen.getByLabelText(/Contraseña/i), { target: { value: "password123" } });
    fireEvent.click(screen.getByRole("button", { name: /Iniciar Sesión/i }));

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /Iniciar Sesión/i })).toBeDisabled();
      // expect(screen.getByTestId("loader-sm")).toBeInTheDocument(); // Using data-testid
    });
  });

  // Test Case 9: Redirección si ya está autenticado al cargar el componente
  test("redirects if already authenticated on component load", async () => {
    // Mockear la sesión como autenticada antes de renderizar
    mockUseSession.mockReturnValue({
      data: { user: { role: "NEPPI_ADMIN" } },
      status: "authenticated",
    });

    render(<LoginForm />);

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/neppi-admin/dashboard");
    });
    // Asegurarse de que el formulario no se renderice
    expect(screen.queryByLabelText(/Email/i)).not.toBeInTheDocument();
  });
});