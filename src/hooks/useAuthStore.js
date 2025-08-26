import { useDispatch, useSelector } from 'react-redux';
import { farmatoditoApi } from '../api';
import { clearErrorMessage, onChecking, onLogin, onLogout } from '../store';


export const useAuthStore = () => {

    const { status, user, errorMessage } = useSelector(state => state.auth);
    const dispatch = useDispatch();

    const startLogin = async ({ email, password }) => {
        dispatch(onChecking());
        try {
            const  data  = {
                ok: true,
                uid: "689b9cec5da8a84544f673a4",
                name: "Sebastian",
                token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOiI2ODliOWNlYzVkYThhODQ1NDRmNjczYTQiLCJuYW1lIjoiU2ViYXN0aWFuIiwiaWF0IjoxNzU2MjQyNTUwLCJleHAiOjE3NTYyNDk3NTB9.2mLjgeXe6rMQ0jS51Q7oGhZkctIVrlsICYqfHnG8_xg"
            }

            //await farmatoditoApi.post('/auth',{ email, password });
            localStorage.setItem('token', data.token);
            localStorage.setItem('token-init-date', new Date().getTime());
            dispatch(onLogin({ name: data.name, uid: data.uid }));

        } catch (error) {
            dispatch(onLogout('Credenciales incorrectas'));
            setTimeout(() => {
                dispatch(clearErrorMessage());
            }, 10);
        }
    }

    const startRegister = async ({ email, password, name }) => {
        dispatch(onChecking());
        try {
            const { data } = await farmatoditoApi.post('/auth/new', { email, password, name });
            localStorage.setItem('token', data.token);
            localStorage.setItem('token-init-date', new Date().getTime());
            dispatch(onLogin({ name: data.name, uid: data.uid }));

        } catch (error) {
            dispatch(onLogout(error.response.data?.msg || '--'));
            setTimeout(() => {
                dispatch(clearErrorMessage());
            }, 10);
        }
    }


    const checkAuthToken = async () => {
        const token = localStorage.getItem('token');
        if (!token) return dispatch(onLogout());

        try {
            const  data  =
            {
                ok: true,
                uid: "689b9cec5da8a84544f673a4",
                name: "Sebastian",
                token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOiI2ODliOWNlYzVkYThhODQ1NDRmNjczYTQiLCJuYW1lIjoiU2ViYXN0aWFuIiwiaWF0IjoxNzU2MjQyNjQzLCJleHAiOjE3NTYyNDk4NDN9.P7yU9sdgshNSsz1HzXI7-sGHFSZbaae69bcfy0NCuyo"
            }
            //await farmatoditoApi.get('auth/renew');
            localStorage.setItem('token', data.token);
            localStorage.setItem('token-init-date', new Date().getTime());
            dispatch(onLogin({ name: data.name, uid: data.uid }));
        } catch (error) {
            localStorage.clear();
            dispatch(onLogout());
        }
    }

    const startLogout = () => {
        localStorage.clear();
        dispatch(onLogout());
    }



    return {
        //* Propiedades
        errorMessage,
        status,
        user,

        //* Métodos
        checkAuthToken,
        startLogin,
        startLogout,
        startRegister,
    }

}