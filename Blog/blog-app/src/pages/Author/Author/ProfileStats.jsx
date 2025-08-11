import React from 'react';

function ProfileStats({ count, icon: Icon, label }) {
    return (
        <div className="text-center w-20 bg-gray-100 rounded-lg py-4">
            <div className="flex justify-center items-center gap-3 mt-2">
                <Icon className="text-teal-500" />
                <h3 className="text-xl font-bold text-teal-500">{count}</h3>
            </div>
            <span className="font-bold text-gray-600 text-sm">{label}</span>
        </div>
    );
}

export default ProfileStats;
