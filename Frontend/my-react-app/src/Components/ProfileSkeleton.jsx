
const ProfileSkeleton = () => {
    return (
        <div className="animate-pulse space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="space-y-2">
                    <div className="h-7 w-40 rounded-lg bg-gray-200" />
                    <div className="h-4 w-64 rounded-lg bg-gray-100" />
                </div>
                <div className="h-10 w-28 rounded-xl bg-gray-200" />
            </div>

            {/* Profile Card */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-5">
                    <div className="h-20 w-20 rounded-full bg-gray-200" />
                    <div className="flex-1 space-y-3">
                        <div className="h-5 w-40 rounded-lg bg-gray-200" />
                        <div className="h-4 w-52 rounded-lg bg-gray-100" />
                    </div>
                </div>
            </div>

            {/* Personal Information */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm space-y-6">
                <div className="h-6 w-48 rounded-lg bg-gray-200" />

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {[1, 2, 3, 4].map((item) => (
                        <div key={item} className="space-y-3">
                            <div className="h-4 w-24 rounded bg-gray-200" />
                            <div className="h-12 w-full rounded-xl bg-gray-100" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Account Details */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm space-y-5">
                <div className="h-6 w-40 rounded-lg bg-gray-200" />
                <div className="h-12 w-full rounded-xl bg-gray-100" />
                <div className="h-12 w-full rounded-xl bg-gray-100" />
            </div>
        </div>
    );
};

export default ProfileSkeleton;
