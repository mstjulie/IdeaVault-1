import Image from 'next/image';
import React from 'react'

const IdeaPage = async () => {
    const res = await fetch('http://localhost:5000/idea')
    const ideas = await res.json()
    return (
        <div className='mt-5 bg-[#FFF8F0]'>
            <h1 className='font-bold text-4xl text-[#4B2E2B] text-center items-center pt-4'>All Ideas</h1>
            <div className='grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-3 pt-2'>
                {
                    ideas.map(idea => <div key={idea._id}>
                        <div className="card bg-base-100 shadow-xl">
                            <figure className="px-4 pt-4">
                                <img
                                    src={idea.imageUrl}
                                    alt={idea.titel}
                                    className="rounded-xl" />
                            </figure>
                            <div className="card-body items-center text-center pb-5">
                                <h2 className="card-title text-[#4B2E2B]">{idea["Idea Titel"]}</h2>
                                <p className='text-[#C08552] font-semibold'>{idea["Detailed Description"]}</p>

                                <div className="flex flex-row justify-between gap-15 pt-3 ">
                                    <div className='text-start'>
                                    <p className='text-[#4B2E2B]'>Category: <span className='text-[#C08552]'>{idea["category"]}</span></p>
                                    <p className='text-[#4B2E2B]'>Target Audience: <span className='text-[#C08552]'> {idea["Target Audience"]}</span></p>
                                    </div>
                                    <button className="btn bg-[#4B2E2B] text-white">View Details</button>
                                </div>
                            </div>
                        </div>
                    </div>)
                }
            </div>
        </div>
    );
}
export default IdeaPage;