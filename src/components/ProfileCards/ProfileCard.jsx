import React from 'react';

const ProfileList = () => {
    const profileDetails = [
        {
            id: 1,
            profileImage: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=1352&auto=format&fit=crop&ixlib=rb-4.0.3',
            name: 'Diouf O',
            jobTitle: 'Senior iOS Developer',
            companyWorked: 'Apple',
        },
        {
            id: 2,
            profileImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1350&auto=format&fit=crop&ixlib=rb-4.0.3',
            name: 'Fawaz A',
            jobTitle: 'Senior Software Engineer',
            companyWorked: 'Share',
        },
        {
            id: 3,
            profileImage: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=1364&auto=format&fit=crop&ixlib=rb-4.0.3',
            name: 'Kumar J',
            jobTitle: 'Senior iOS Developer',
            companyWorked: "McDonald's",
        },
    ];

    return (
        <div className='marquee marquee--reverse'>
            <div className='marquee__track'>
                {[...profileDetails, ...profileDetails].map((profile, idx) => (
                    <div key={`${profile.id}-${idx}`} className='mr-5'>
                        <div className='bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden'>
                            <div>
                                <img
                                    src={profile.profileImage}
                                    alt={profile.name}
                                    className='w-full h-40 object-cover object-center'
                                />
                            </div>
                            <div className='p-4'>
                                <h3 className='text-base font-semibold text-gray-900'>{profile.name}</h3>
                                <p className='text-blue-600 font-medium mt-0.5 text-sm'>{profile.jobTitle}</p>
                                <p className='text-gray-600 mt-1 text-sm'>
                                    Worked at <span className='font-medium text-gray-900'>{profile.companyWorked}</span>
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProfileList;