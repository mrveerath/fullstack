import './index.css';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import Blogs from './pages/Blogs/Blogs.jsx';
import Authentication from './pages/Authentication/Authentication.jsx';
import ErrorPage from "./Components/ErrorPage.jsx";
import LoginPage from "./pages/Authentication/Login.jsx";
import Register from "./pages/Authentication/Register.jsx";
import Forgot from "./pages/Authentication/ForgotPage/Forgot.jsx";
import FoundAccount from './pages/Authentication/ForgotPage/ForgtPages/AccountFound.jsx';
import AccountNotFound from './pages/Authentication/ForgotPage/ForgtPages/AccountNotFound.jsx';
import ResetError from './pages/Authentication/ForgotPage/ForgtPages/ResetError.jsx';
import ProtectedRoute from './Components/ProtectedRoute.jsx';
import FindAccount from './pages/Authentication/ForgotPage/ForgtPages/FindAccount.jsx';
import Verification from './pages/UserDashboard/Verification/Verification.jsx';
import SetupProfile from './pages/UserDashboard/ProfileSetup/SetupProfile.jsx';
import Blog from './pages/Blogs/Blog.jsx';
import CreateBlogPost from './pages/Blogs/CreateBlog.jsx';
import SingleBlog from './pages/Blogs/SingleBlog.jsx';
import ChangePassword from './pages/Authentication/ForgotPage/ForgtPages/ChangePassword.jsx';
import VerifyOtpPage from './pages/Authentication/ForgotPage/ForgtPages/VerifyOtp.jsx';
import { globalStore, persistor } from './Redux/globalStore.js';
import { PersistGate } from 'redux-persist/integration/react';
import User from './pages/UserDashboard/User.jsx';
import RequestOtpModal from './pages/UserDashboard/Verification/RequestOtp.jsx';
import VerifyOtp from './pages/UserDashboard/Verification/VerifyOtp.jsx';
import UserProfilePage from './pages/UserDashboard/User/UserProfilePage.jsx';
import ReaderProtectedRoute from './Components/ReaderProtectedRoute.jsx';
import AuthorProtectedRoute from './Components/AuthorProtectedRoute.jsx';
import Setting from './pages/UserDashboard/User/Setting/Setting.jsx';
import EditProfile from './pages/UserDashboard/User/Setting/Components/EditProfile.jsx';
import DeleteAccount from './pages/UserDashboard/User/Setting/Components/DeleteAccount.jsx';
import WebSocketProvider from './Components/WebSocket.jsx';
import ChangeOldPassword from './pages/UserDashboard/User/Setting/Components/ChangePassword/ChangePassword.jsx';
import RequestOtpForChangePassword from './pages/UserDashboard/User/Setting/Components/ChangePassword/RequestOtp.jsx';
import ChangeAvatar from './pages/UserDashboard/User/Setting/Components/ChangeAvatar.jsx';
import ChangeCover from './pages/UserDashboard/User/Setting/Components/ChangeCover.jsx';

const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Blog />,
        children: [
          {
            path: "",
            element: <Blogs />
          },
          {
            path: "createBlog",
            element: (
              <CreateBlogPost />
            )
          },
          {
            path: "Blog/:blogId",
            element: <SingleBlog />
          },
        ]
      },
      {
        path: "/authentication",
        element: <Authentication />,
        children: [
          { path: "login", element: <LoginPage /> },
          { path: "registration", element: <Register /> },
          {
            path: "forgotAccount",
            element: (
              <Forgot />
            ),
            children: [
              { path: "", element: <FindAccount /> },
              { path: "accountFound/:Id", element: <FoundAccount /> },
              { path: "accountNotFound", element: <AccountNotFound /> },
              { path: "changePassword/:Id", element: <ChangePassword /> },
              { path: "verifyOtp/:Id", element: <VerifyOtpPage /> },
              { path: "failedToReset", element: <ResetError /> }
            ]
          }
        ]
      },
      {
        path: "/reader",
        element: (
          <ProtectedRoute>
            <ReaderProtectedRoute>
              <User />
            </ReaderProtectedRoute>
          </ProtectedRoute>
        ),
        children: [
          {
            path: "setupProfile/:Id",
            element: <SetupProfile />
          },
          {
            path: "verifyUser",
            element: <Verification />,
            children: [
              { path: ":Id/requestOtp", element: <RequestOtpModal /> },
              { path: ":Id/verifyOtp", element: <VerifyOtp /> }
            ]
          },
          {
            path: 'profile/:Id',
            element: <UserProfilePage />,
            children: [
              {
                path: 'settings',
                element: <Setting />,
                children: [
                  {
                    path: "editProfile",
                    element: <EditProfile />
                  },
                  {
                    path: 'deleteProfile',
                    element: <DeleteAccount />
                  },
                  {
                    path: 'changePassword',
                    element: <h1>Hello</h1>
                  },
                  {
                    path: 'changeAvatar',
                    element: <ChangeAvatar />
                  },
                  {
                    path: 'changeCoverImage',
                    element: <ChangeCover />
                  }
                ]
              },
            ]
          }
        ]
      },
      {
        path: "/author",
        element: (
          <ProtectedRoute>
            <AuthorProtectedRoute>
              <User />
            </AuthorProtectedRoute>
          </ProtectedRoute>
        ),
        children: [
          {
            path: "setupProfile/:Id",
            element: <SetupProfile />
          },
          {
            path: "verifyUser",
            element: <Verification />,
            children: [
              { path: ":Id/requestOtp", element: <RequestOtpModal /> },
              { path: ":Id/verifyOtp", element: <VerifyOtp /> }
            ]
          },
          {
            path: 'profile/:Id',
            element: <UserProfilePage />,
            children: [
              {
                path: 'settings',
                element: <Setting />,
                children: [
                  {
                    path: "editProfile",
                    element: <EditProfile />
                  },
                  {
                    path: 'deleteProfile',
                    element: <DeleteAccount />
                  },
                  {
                    path: 'changeAvatar',
                    element: <ChangeAvatar />
                  },
                  {
                    path: 'changeCoverImage',
                    element: <ChangeCover />
                  },
                  {
                    path: 'updatePassword',
                    element: <ChangeOldPassword />,
                    children: [
                      {
                        path: '',
                        element: <RequestOtpForChangePassword />
                      }
                    ]
                  }
                ]
              },
            ]
          }
        ]
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <WebSocketProvider url="http://localhost:2000">
    <PersistGate loading={null} persistor={persistor}>
      <Provider store={globalStore}>
        <RouterProvider router={routes} />
      </Provider>
    </PersistGate>
  </WebSocketProvider>
);
