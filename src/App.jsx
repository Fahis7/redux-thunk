import React from 'react';
import { Provider } from 'react-redux';
import store from './store/store';
import UserList from './components/userList';


const App = () => {
  return (
    <Provider store={store}>
      <UserList />
    </Provider>
  );
};

export default App;
