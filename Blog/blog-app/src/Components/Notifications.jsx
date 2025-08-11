import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { WebSocketContext } from './WebSocket';
import { FaBell } from 'react-icons/fa';

function Notifications({ setShowNotifications }) {
  const { notification,readNotifications}= useContext(WebSocketContext);
  return (
    <div className="fixed top-0 right-0 bg-zinc-900 bg-opacity-50 h-screen w-full flex items-end justify-end p-4 z-50">
      <motion.div
        className="relative bg-white w-full sm:w-2/3 md:w-1/2 lg:w-2/5 h-full rounded-lg shadow-lg"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {/* Close Button */}
        <button
          className="absolute top-4 -left-8 text-zinc-900 bg-white px-3 py-1 rounded-full shadow-md hover:bg-zinc-100"
          onClick={() => setShowNotifications(false)}
        >
          ✕
        </button>

        {/* Notifications Header */}
        <h2 className="text-xl font-semibold p-4 border-b border-gray-200">Notifications</h2>

        {/* Notifications Content */}
        <div className="p-4 overflow-y-auto h-[calc(100%-4rem)]">
          {
            notification[0].map((item, index) =>(
              <div onClick={() => readNotifications(item._id,item.receiver)} key={index} className={` cursor-pointer flex p-2 rounded justify-between items-center gap-2 mb-2 ${item.status === "unread" ? "bg-zinc-200":"bg-white"} border-2 border-zinc-300`} >
                <div className='flex gap-4 items-center'>
                <FaBell className="text-teal-500 mr-2" />
                <p className="text-gray-700 text-md font-bold">{item.message}</p>
                </div>
                <p className='text-sm'>{new Date(item.createdAt).toLocaleDateString()}</p>
              </div>
            ))
          }
        </div>
      </motion.div>
    </div>
  );
}

export default Notifications;
