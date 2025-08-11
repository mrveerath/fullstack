import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Outlet } from 'react-router-dom';
import { resetAccountDetail } from '../../../Redux/ForgotAccountSlice';
function Forgot() {
  const dispatchAction = useDispatch()
  useEffect(() => {
    dispatchAction(resetAccountDetail())
  }, [])
  return (
    <main className='h-screen w-full p-16 flex items-center justify-center'>
      <Outlet />
    </main>
  );
}

export default Forgot;
