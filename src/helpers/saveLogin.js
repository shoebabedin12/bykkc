import store from "../features/store/store";
import { LoginUser } from "../features/users/userSlice";

// Updates the saved login, e.g. saveLogin({ token }) or saveLogin({ user }).
const saveLogin = (changes) => {
  const login = { ...store.getState().login.userLogin, ...changes };
  localStorage.setItem("User", JSON.stringify(login));
  store.dispatch(LoginUser(login));
};

export default saveLogin;
