import key1 from '../assets/key1.png';
import key2 from '../assets/key2.png';
import key3 from '../assets/key3.png';

const KeyCapabilities = () => {
    return (
      <section className="bg-[#f5f5f7] py-20 px-4 min-h-screen flex flex-col items-center font-sans">
   
        <h2 className="text-[40px] md:text-[48px] font-semibold text-[#1d1d1f] mb-16">
          Key Capabilities
        </h2>
  
    
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl w-full">
          
    
          <div className="bg-white  p-10 flex flex-col  shadow-sm hover:shadow-md transition-shadow">
            <div className=" flex items-center justify-center mb-8">
     
              <img src={key1} alt="Service Widgets" className="max-w-full h-auto" />
            </div>
            <h3 className="text-[24px] font-bold text-[#1d1d1f] mb-4">
              Service Widgets
            </h3>
            <p className="text-[#86868b] text-[17px] leading-relaxed mb-8">
              Direct home screen access to application content.
            </p>
            <button className="w-12 h-12 bg-[#f5f5f7] rounded-full flex items-center justify-center self-start hover:bg-[#e8e8ed] transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
  
          <div className="bg-white  p-10 flex flex-col  shadow-sm hover:shadow-md transition-shadow">
            <div className=" flex items-center justify-center mb-8">
         
              <img src={key2} alt="Distributed Capabilities" className="max-w-full h-auto" />
            </div>
            <h3 className="text-[24px] font-bold text-[#1d1d1f] mb-4">
              Distributed Capabilities
            </h3>
            <p className="text-[#86868b] text-[17px] leading-relaxed mb-8">
              Distributed soft bus, device virtualization, data management, and task scheduling.
            </p>
            <button className="w-12 h-12 bg-[#f5f5f7] rounded-full flex items-center justify-center self-start hover:bg-[#e8e8ed] transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
  
          <div className="bg-white  p-10 flex flex-col ] shadow-sm hover:shadow-md transition-shadow">
            <div className=" flex items-center justify-center mb-8">
              <img src={key3} alt="IDE Tools" className="max-w-full h-auto" />
            </div>
            <h3 className="text-[24px] font-bold text-[#1d1d1f] mb-4">
              IDE Tools
            </h3>
            <p className="text-[#86868b] text-[17px] leading-relaxed mb-8">
              End-to-end HarmonyOS application development services, including project template creation.
            </p>
            <button className="w-12 h-12 bg-[#f5f5f7] rounded-full flex items-center justify-center self-start hover:bg-[#e8e8ed] transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
  
        </div>
      </section>
    );
  };
  
  export default KeyCapabilities;