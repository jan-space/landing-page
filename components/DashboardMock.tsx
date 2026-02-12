import React from 'react';
import { 
  Search, LayoutGrid, Folder, CreditCard, Settings, X, 
  Bell, MoreHorizontal, Filter, TrendingUp, Star, 
  Plus, Users, Mail, MessageSquare, CheckCircle2,
  Clock, AlertCircle, Check, Briefcase, Calendar,
  ChevronRight, Command
} from 'lucide-react';

export const DashboardMock: React.FC = () => {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden flex w-full aspect-[16/12] text-sans font-inter select-none transition-colors duration-200">
      
      {/* Sidebar */}
      <div className="w-28 bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 flex flex-col justify-between p-2 hidden md:flex">
        <div>
            <div className="flex items-center gap-1.5 mb-3 px-1">
                <div className="bg-black dark:bg-white text-white dark:text-black p-0.5 rounded-[3px]">
                    <X size={8} strokeWidth={3} />
                </div>
                <span className="font-bold text-[9px] text-gray-900 dark:text-white tracking-tight">CutFlow CRM</span>
            </div>
            
            <div className="space-y-0.5">
                <div className="text-[7px] font-bold text-gray-400 dark:text-gray-500 mb-1 px-1 uppercase tracking-wider">Workspace</div>
                <SidebarItem icon={<LayoutGrid size={9} />} label="Dashboard" active />
                <SidebarItem icon={<Folder size={9} />} label="Projects" />
                <SidebarItem icon={<Users size={9} />} label="Leads" />
                <SidebarItem icon={<CreditCard size={9} />} label="Payments" />
                <SidebarItem icon={<Settings size={9} />} label="Preferences" />
            </div>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors group">
            <div className="w-4 h-4 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 group-hover:bg-gray-300 dark:group-hover:bg-gray-600 transition-colors">
                <Users size={8} />
            </div>
            <div>
                <div className="text-[8px] font-bold text-gray-900 dark:text-white">Sign In</div>
                <div className="text-[7px] text-gray-400 leading-none">Access account</div>
            </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-white dark:bg-gray-900/50 overflow-hidden">
        
        {/* Header */}
        <div className="h-8 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-3">
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                <h2 className="text-[10px] font-bold text-gray-900 dark:text-white">Dashboard</h2>
                <span className="text-gray-300 dark:text-gray-700 text-[8px]">|</span>
                <span className="text-[9px]">Overview</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="bg-gray-50 dark:bg-gray-900 px-1.5 py-0.5 rounded flex items-center gap-1.5 w-32 border border-gray-200 dark:border-gray-700 focus-within:border-gray-300 transition-all shadow-sm group">
                    <Search size={7} className="text-gray-400 group-focus-within:text-gray-600" />
                    <input className="bg-transparent border-none outline-none text-[8px] w-full text-gray-600 dark:text-gray-300 placeholder-gray-400" placeholder="Search..." />
                    <div className="bg-white dark:bg-gray-800 px-1 py-0.5 rounded-[2px] text-[6px] text-gray-400 border border-gray-200 dark:border-gray-600 flex items-center gap-0.5">
                        <Command size={5} />K
                    </div>
                </div>
                <button className="bg-black dark:bg-white text-white dark:text-black px-2 py-0.5 rounded text-[8px] font-semibold flex items-center gap-1 shadow-sm hover:opacity-90 transition-opacity">
                    <Plus size={7} /> Add New
                </button>
            </div>
        </div>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-3 bg-gray-50/50 dark:bg-gray-900/50 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
            
            {/* Top Stats Row */}
            <div className="grid grid-cols-12 gap-2 mb-3">
                
                {/* Pipeline Health */}
                <div className="col-span-5 bg-white dark:bg-gray-950 rounded border border-gray-200 dark:border-gray-800 p-2 shadow-sm">
                    <div className="mb-2">
                        <h3 className="text-[9px] font-bold text-gray-900 dark:text-white">Pipeline Health</h3>
                        <p className="text-[7px] text-gray-400 mt-0.5">This months performance</p>
                    </div>
                    <div className="grid grid-cols-4 gap-1">
                        <StatItem label="Leads" value="7" change="+17%" color="blue" icon={<Users size={7} />} />
                        <StatItem label="Clients" value="4" change="60%" color="purple" icon={<Briefcase size={7} />} />
                        <StatItem label="Won" value="3" change="-" color="green" icon={<CheckCircle2 size={7} />} />
                        <StatItem label="Lost" value="2" change="-" color="red" icon={<X size={7} />} />
                    </div>
                </div>

                {/* Total Pipeline Value */}
                <div className="col-span-4 bg-white dark:bg-gray-950 rounded border border-gray-200 dark:border-gray-800 p-2 shadow-sm relative overflow-hidden flex flex-col justify-between">
                    <div className="absolute right-0 top-0 opacity-[0.03] text-7xl font-serif -mr-1 -mt-3 select-none pointer-events-none text-black dark:text-white leading-none">$</div>
                    <div className="relative z-10">
                        <div className="text-[7px] font-bold text-gray-400 uppercase tracking-wide">Total Pipeline Value</div>
                        <div className="text-lg font-bold text-gray-900 dark:text-white mt-0.5 mb-0.5">$11,500</div>
                        <span className="inline-block bg-gray-50 dark:bg-gray-900 text-gray-400 text-[6px] px-1 py-0.5 rounded border border-gray-100 dark:border-gray-800">No change vs last month</span>
                    </div>
                    <div className="space-y-0.5 relative z-10 mt-1 pt-1 border-t border-gray-50 dark:border-gray-800">
                        <div className="flex justify-between text-[7px]">
                            <span className="text-gray-500 dark:text-gray-400">Pending Payments</span>
                            <span className="font-bold text-gray-900 dark:text-white">$7,200</span>
                        </div>
                        <div className="flex justify-between text-[7px]">
                            <span className="text-gray-500 dark:text-gray-400">Payments Received</span>
                            <span className="font-bold text-gray-900 dark:text-white">$950</span>
                        </div>
                    </div>
                </div>

                {/* System Notice */}
                <div className="col-span-3 bg-[#111827] dark:bg-black text-white rounded p-2 shadow-sm flex flex-col justify-between border border-gray-800">
                    <div>
                        <div className="flex items-center gap-1 mb-1 text-gray-400 text-[7px] font-bold uppercase tracking-wider">
                            <Bell size={7} /> System Notice
                        </div>
                        <p className="text-[7px] leading-relaxed text-gray-300 font-medium">
                            Welcome to CutFlow CRM. Add your first lead to start tracking clients.
                        </p>
                    </div>
                    <div className="text-[6px] text-gray-500 mt-1">Just now</div>
                </div>
            </div>

            {/* Pipeline Section */}
            <div>
                <div className="flex justify-between items-end mb-2">
                    <div>
                        <h3 className="text-[10px] font-bold text-gray-900 dark:text-white">Deal Pipeline</h3>
                        <p className="text-[8px] text-gray-500 dark:text-gray-400 mt-0.5">Drag and drop leads to update their stage</p>
                    </div>
                </div>

                <div className="grid grid-cols-5 gap-1.5 overflow-x-auto pb-2 min-w-[500px] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
                    
                    {/* Column: LEAD */}
                    <div className="flex flex-col gap-1">
                        <ColumnHeader label="LEAD" count={2} color="bg-blue-600" />
                        <DealCard 
                            name="Adam Smith" 
                            company="PixelProspects" 
                            amount="$800" 
                            tags={['62', '2']}
                            stars={3}
                            avatar="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=64&h=64&fit=crop&crop=faces"
                        />
                         <DealCard 
                            name="David Lucas" 
                            company="FrameFusion" 
                            amount="$1,800" 
                            tags={['Email']}
                            stars={4}
                            avatar="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=64&h=64&fit=crop&crop=faces"
                        />
                    </div>

                    {/* Column: CONTACTED */}
                    <div className="flex flex-col gap-1">
                         <ColumnHeader label="CONTACTED" count={2} color="bg-slate-500" />
                         <DealCard 
                            name="David Lucas" 
                            company="FrameFusion" 
                            amount="$1,500" 
                            tags={['38']}
                            stars={4}
                            avatar="https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=64&h=64&fit=crop&crop=faces"
                        />
                        <DealCard 
                            name="Sarah Jones" 
                            company="TechVibe" 
                            amount="$2,200" 
                            tags={['User']}
                            stars={3}
                            avatar="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=64&h=64&fit=crop&crop=faces"
                        />
                    </div>

                     {/* Column: NEGOTIATION */}
                     <div className="flex flex-col gap-1">
                        <ColumnHeader label="NEGOTIATION" count={1} color="bg-orange-500" />
                         <DealCard 
                            name="Laura Bennett" 
                            company="VideoWave" 
                            amount="$4,500" 
                            tags={['Folder', 'User']}
                            stars={3}
                            avatar="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=faces"
                        />
                    </div>

                    {/* Column: TRIAL PROJECT */}
                    <div className="flex flex-col gap-1">
                        <ColumnHeader label="TRIAL PROJECT" count={1} color="bg-indigo-600" />
                        <DealCard 
                            name="Emma Davis" 
                            company="MotionLaunch" 
                            amount="$1,000" 
                            tags={['Task']}
                            stars={3}
                            avatar="https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=64&h=64&fit=crop&crop=faces"
                        />
                         <DealCard 
                            name="James Clark" 
                            company="MotionLaunch" 
                            amount="$1,000" 
                            tags={['Task', 'User']}
                            stars={3}
                            avatar="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=faces"
                        />
                    </div>

                     {/* Column: CLOSED */}
                     <div className="flex flex-col gap-1">
                        <ColumnHeader label="CLOSED" count={3} color="bg-green-600" />
                        <DealCard 
                            name="Emma Davis" 
                            company="EditFlow" 
                            amount="$6,200" 
                            tags={['User']}
                            badge="Referral"
                            stars={5}
                            avatar="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=64&h=64&fit=crop&crop=faces"
                        />
                         <DealCard 
                            name="Emma Davis" 
                            company="EditFlow" 
                            amount="$5,200" 
                            tags={['User']}
                            badge="Referral"
                            stars={4}
                            avatar="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=64&h=64&fit=crop&crop=faces"
                        />
                        <DealCard 
                            name="Ethan Roberts" 
                            company="CreatorWorks" 
                            amount="$900" 
                            tags={['Event']}
                            stars={4}
                            avatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=faces"
                        />
                    </div>

                </div>

            </div>

        </div>
      </div>
    </div>
  );
};

// Helper Components

const SidebarItem = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => (
    <div className={`flex items-center gap-1.5 px-1.5 py-1 rounded-[4px] text-[8px] font-medium cursor-pointer transition-colors mb-0.5 ${active ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 shadow-sm border border-blue-100 dark:border-blue-900/50' : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-900 border border-transparent'}`}>
        {icon}
        <span>{label}</span>
    </div>
);

const StatItem = ({ label, value, change, color, icon }: any) => {
    const colors: any = {
        blue: "bg-blue-50 border-blue-100 text-blue-600",
        purple: "bg-purple-50 border-purple-100 text-purple-600",
        green: "bg-green-50 border-green-100 text-green-600",
        red: "bg-red-50 border-red-100 text-red-600",
    }
    const darkColors: any = {
         blue: "dark:bg-blue-900/10 dark:border-blue-900/30 dark:text-blue-400",
         purple: "dark:bg-purple-900/10 dark:border-purple-900/30 dark:text-purple-400",
         green: "dark:bg-green-900/10 dark:border-green-900/30 dark:text-green-400",
         red: "dark:bg-red-900/10 dark:border-red-900/30 dark:text-red-400",
    }
    
    return (
        <div className={`p-1.5 rounded border flex flex-col justify-between h-full ${colors[color]} ${darkColors[color]}`}>
            <div className="flex items-center gap-0.5 mb-0.5">
                {icon}
                <span className="text-[7px] font-bold text-gray-700 dark:text-gray-300">{label}</span>
            </div>
            <div className="mt-0.5">
                <span className="text-[11px] font-bold text-gray-900 dark:text-white block leading-none mb-0.5">{value}</span>
                <span className={`text-[6px] font-bold ${change === '-' ? 'text-gray-400' : 'text-green-600'}`}>{change}</span>
            </div>
        </div>
    );
}

const ColumnHeader = ({ label, count, color }: any) => (
    <div className="flex items-center gap-1 mb-1 px-0.5">
        <span className={`${color} text-white text-[6px] font-bold px-1 py-0.5 rounded-[2px] uppercase tracking-wide`}>{label}</span>
        <span className="text-[7px] text-gray-400 font-medium">{count}</span>
    </div>
);

const DealCard = ({ name, company, amount, tags = [], stars, avatar, badge }: any) => (
    <div className="bg-white dark:bg-gray-950 p-1.5 rounded border border-gray-100 dark:border-gray-800 shadow-sm group hover:shadow-md hover:border-blue-300 dark:hover:border-blue-700 transition-all cursor-grab active:cursor-grabbing">
        <div className="flex justify-between items-start mb-1">
            <div className="flex items-center gap-1">
                <img src={avatar} alt="" className="w-4 h-4 rounded-full object-cover ring-1 ring-gray-100 dark:ring-gray-800" />
                <div className="overflow-hidden min-w-0">
                    <div className="text-[7px] font-bold text-gray-900 dark:text-white truncate leading-tight">{name}</div>
                    <div className="text-[6px] text-gray-400 truncate flex items-center gap-1 leading-tight mt-0.5">
                        {company}
                        {badge && <span className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-500 px-0.5 rounded-[2px] text-[5px] uppercase font-bold">{badge}</span>}
                    </div>
                </div>
            </div>
        </div>
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-0.5">
                <span className="text-[6px] font-bold text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-0.5 py-px rounded-[2px] border border-green-100 dark:border-green-800/30">{amount}</span>
                 {tags.map((t: string, i: number) => (
                    <span key={i} className="text-[5px] bg-gray-50 dark:bg-gray-900 text-gray-500 px-0.5 py-px rounded-[2px] border border-gray-100 dark:border-gray-800 flex items-center gap-0.5">
                        {t === 'Email' ? <Mail size={4}/> : t === 'User' ? <Users size={4}/> : t === 'Folder' ? <Folder size={4} /> : t}
                    </span>
                 ))}
            </div>
            <div className="flex text-yellow-400 gap-px">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} size={3} fill={i < stars ? "currentColor" : "none"} className={i >= stars ? "text-gray-100 dark:text-gray-800" : ""} />
                ))}
            </div>
        </div>
    </div>
);