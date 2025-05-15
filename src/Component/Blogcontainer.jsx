import React from 'react';

const Blogcontainer = () => {
    return (
        <div>
             <div className='max-w-screen-2xl mx-auto px-8 md:px-12 lg:px-16 xl:px-24'>
                <div className='bg-white px-5 py-6 rounded-2xl mt-5'>
                        <p className='text-xl font-bold'>Question: What is useState and how does it work in React?</p>
                        <div className="w-full border-t border-dashed border-gray-300 my-2 lg:my-5"></div>
                        <p className='text-[#176AE5] font-semibold mb-2'>Answer:useState is a React hook that allows you to manage component-level state in functional components. It returns an array with the current state value and a function to update it. You can initialize it with a default value.</p>
                        
                        <div className="w-full border-t border-dashed border-gray-300 my-2 lg:my-5"></div>

                        <div className='flex items-center gap-2 text-gray-500'>
                            
                            <p>Added at </p>
                            <p className='font-semibold'>15/5/2025</p>
                        </div>
                    </div>
                    <div className='bg-white px-5 py-6 rounded-2xl mt-5'>
                        <p className='text-xl font-bold'>Question: What is the purpose of useEffect in React?</p>
                        <div className="w-full border-t border-dashed border-gray-300 my-2 lg:my-5"></div>
                        <p className='text-[#176AE5] font-semibold mb-2'>Answer: The useEffect hook is used to handle side effects in React components, such as data fetching, subscriptions, or manually changing the DOM. It runs after the render and can be configured to re-run when dependencies change.</p>
                        
                        <div className="w-full border-t border-dashed border-gray-300 my-2 lg:my-5"></div>
                        <div className='flex items-center gap-2 text-gray-500'>
                            
                            <p>Added at </p>
                            <p className='font-semibold'>15/5/2025</p>
                        </div>
                    </div>
                    <div className='bg-white px-5 py-6 rounded-2xl mt-5'>
                        <p className='text-xl font-bold'>Question:What is a custom hook in React and when should you use one?</p>
                        <div className="w-full border-t border-dashed border-gray-300 my-2 lg:my-5"></div>
                        <p className='text-[#176AE5] font-semibold mb-2'>Answer:  A custom hook is a function in React that encapsulates reusable stateful logic using other hooks. It is useful for reducing code duplication and maintaining cleaner, more modular code.</p>
                        
                        <div className="w-full border-t border-dashed border-gray-300 my-2 lg:my-5"></div>
                        <div className='flex items-center gap-2 text-gray-500'>
                            
                            <p>Added at </p>
                            <p className='font-semibold'>15/5/2025</p>
                        </div>
                    </div>
                    <div className='bg-white px-5 py-6 rounded-2xl mt-5'>
                        <p className='text-xl font-bold'>Question: Difference between controlled and uncontrolled components? Which one is better?</p>
                        <div className="w-full border-t border-dashed border-gray-300 my-2 lg:my-5"></div>
                        <p className='text-[#176AE5] font-semibold mb-2'>Answer: Controlled components rely on React state to manage their form data, making them more predictable and easier to validate. Uncontrolled components store form data in the DOM, suitable for simpler use cases. Controlled components are generally preferred for complex forms.</p>
                       
                        <div className="w-full border-t border-dashed border-gray-300 my-2 lg:my-5"></div>
                        <div className='flex items-center gap-2 text-gray-500'>
                            
                            <p>Added at </p>
                            <p className='font-semibold'>15/5/2025</p>
                        </div>
                    </div>
                    <div className='bg-white px-5 py-6 rounded-2xl mt-5'>
                        <p className='text-xl font-bold'>Question: Tell us something about useFormStatus() (explore and explain)?</p>
                        <div className="w-full border-t border-dashed border-gray-300 my-2 lg:my-5"></div>
                        <p className='text-[#176AE5] font-semibold mb-2'>Answer: useFormStatus() is a hook in React that allows you to track the submission status of a form, such as whether the form is currently being submitted, or if it was successful or failed. It is useful for handling UI feedback during form interactions.</p>
                        <p className='text-xl'></p>
                        <div className="w-full border-t border-dashed border-gray-300 my-2 lg:my-5"></div>
                        <div className='flex items-center gap-2 text-gray-500'>
                            
                            <p>Added at </p>
                            <p className='font-semibold'>15/5/2025</p>
                        </div>
                    </div>
                    
                </div>
            
            
        </div>
    );
};

export default Blogcontainer;
