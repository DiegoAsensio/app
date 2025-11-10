import {createContext, useContext, useState, useEffect} from "react";
import {authService} from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({children}) => {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const initAuth = async () => {
			const token = authService.getToken();
			if (token) {
				try {
					const userData = await authService.verifyToken();
					setUser(userData.user);
				} catch (error) {
					authService.logout();
				}
			}
			setLoading(false);
		};

		initAuth();
	}, []);

	const login = async (credentials) => {
		try {
			const data = await authService.login(credentials);
			setUser(data.user);
			return data;
		} catch (error) {
			throw error;
		}
	};

	const register = async (userData) => {
		try {
			const data = await authService.register(userData);
			setUser(data.user);
			return data;
		} catch (error) {
			throw error;
		}
	};

	const logout = () => {
		authService.logout();
		setUser(null);
	};

	const value = {
		user,
		login,
		register,
		logout,
		isAuthenticated: !!user,
		loading,
	};

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error("useAuth debe ser usado dentro de un AuthProvider");
	}
	return context;
};
