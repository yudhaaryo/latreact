import React, { useCallback, useState } from 'react';

interface GetDataResponseInterface {
    name: string;
    imageUrl: string;
    url: string;
    videoGames: string[];
    tvShows: string[];
}

const Table = () => {
    const [getData, setGetData] = useState<GetDataResponseInterface[]>([]);
    const [loading, setLoading] = useState(false);

    const handleClick = useCallback(async () => {
        setLoading(true);

        const response = await fetch('https://api.disneyapi.dev/character');
        const result = await response.json();
        setGetData(result.data || []);

        
        setTimeout(() => {
            setLoading(false);
        }, 1500); 
    }, []);

    return (
        <div className='p-10 space-y-6'>
            <button
                className='bg-fuchsia-600 text-white px-6 py-3 rounded-md disabled:opacity-50'
                onClick={handleClick}
                disabled={loading}
            >
                {loading ? 'Loading...' : 'Click'}
            </button>

            <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
                <table className="w-full text-sm text-left rtl:text-right text-body">
                    <thead className="bg-neutral-secondary-soft border-b border-default">
                        <tr>
                            <th className="px-6 py-3 font-medium">Name</th>
                            <th className="px-6 py-3 font-medium">Image URL</th>
                            <th className="px-6 py-3 font-medium">URL</th>
                            <th className="px-6 py-3 font-medium">Video games</th>
                            <th className="px-6 py-3 font-medium">TV Shows</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="px-6 py-3 text-center text-black text-4xl"
                                >
                                    Sabar ya lagi loading...
                                </td>
                            </tr>
                        ) : (
                            getData.map((i, idx) => (
                                <tr key={idx}>
                                    <td className="px-6 py-3">{i.name}</td>
                                    <td className="px-6 py-3">{i.imageUrl}</td>
                                    <td className="px-6 py-3">{i.url}</td>
                                    <td className="px-6 py-3">{i.videoGames?.join(', ')}</td>
                                    <td className="px-6 py-3">{i.tvShows?.join(', ')}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Table;
