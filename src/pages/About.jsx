const About = () => {
  return (
    <>
      <div className='flex flex-wrap gap-2 sm:gap-x-6 items-center justify-center'>
        <h1 className='text-4xl font-bold leading-none tracking-tight sm:text-6xl'>
          We love
        </h1>
        <div className='stats bg-primary shadow'>
          <div className='stat'>
            <div className='stat-title text-primary-content text-4xl font-bold tracking-widest'>
            EunojaCart
            </div>
          </div>
        </div>
      </div>
      <p className='mt-6 text-lg leading-8 max-w-2xl mx-auto'>
      Welcome to EunojaCart by Roja — where thoughtful design meets everyday essentials.  
We curate products that blend creativity, comfort, and quality to elevate your lifestyle.  
Every item in our collection is chosen with purpose, ensuring a unique experience tailored just for you.

      </p>
    </>
  );
};
export default About;
