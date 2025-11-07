'use client';

import { useSidebarContext } from '@/contexts/sidebar-context';
import Image from 'next/image';
import Link from 'next/link';

import { usePathname } from 'next/navigation';
import { FaAlignLeft, FaBackward, FaDatabase, FaHome, FaRobot, FaSearch, FaWifi } from 'react-icons/fa';
import { IoMdMenu } from 'react-icons/io';

function Sidebar() {
  const sidebarContext = useSidebarContext();
  const pathname = usePathname();

  return (
    <div className="relative">
      <div
        className={`sidebar fixed top-0 left-0 lg:static h-screen lg:h-screen lg:left-0 p-4 w-[300px] lg:overflow-y-auto text-center bg-light-1 text-light-text dark:bg-darkbg-1 z-10 ${
          sidebarContext.sidebarOpen ? '' : 'hidden'
        }`}
      >
        <div className="py-2 px-3 dark:bg-darkbg-4 bg-gray-200 dark:text-dark-text text-light-text flex gap-6 rounded-xl cursor-pointer absolute top-3 md:hidden right-3">
          <IoMdMenu className="text-xl" onClick={sidebarContext.toggleSidebar} />
        </div>
        <div className="text-gray-100 text-xl pb-[35px]">
          <div className="p-2.5 mt-1 flex items-center">
            <Image src="/logofb.png" width="80" height="80" alt="" />
            <span className="text-2xl">PrimeAGApp</span>
            <i className="bi bi-x cursor-pointer ml-10 lg:hidden" onClick={sidebarContext.toggleSidebar} />
          </div>
        </div>

        <Link
          href={`/dashboard`}
          className={`p-2.5 mt-3 flex items-center rounded-lg px-4 duration-300 cursor-pointer border-[1px] border-transparent  ${
            pathname &&
            pathname.includes('/dashboard') &&
            !pathname.includes('/dashboard/') &&
            'dark:bg-[#0077ff33] dark:border-blueaccent dark:text-blueaccent border-[1px] font-semibold bg-[#0077ff33] border-blueaccent text-blueaccent'
          } dark:hover:bg-[#0077ff33] dark:hover:border-blueaccent dark:hover:border-[1px]  dark:text-white hover:bg-[#0077ff33] hover:border-blueaccent hover:border-[1px]`}
        >
          <FaHome className="text-lg" />
          <span className="text-[17px] ml-4">Dashboard</span>
        </Link>
        <Link
          href={`/dashboard/statistics`}
          className={`p-2.5 mt-3 flex items-center rounded-lg px-4 duration-300 cursor-pointer border-[1px] border-transparent ${
            pathname &&
            pathname.includes('/statistics') &&
            'dark:bg-[#0077ff33] dark:border-blueaccent dark:text-blueaccent border-[1px] font-semibold bg-[#0077ff33] border-blueaccent text-blueaccent'
          } dark:hover:bg-[#0077ff33] dark:hover:border-blueaccent dark:hover:border-[1px]  dark:text-white hover:bg-[#0077ff33] hover:border-blueaccent hover:border-[1px]`}
        >
          <FaAlignLeft className="text-lg" />
          <span className="text-[17px] ml-4 ">Statistics</span>
        </Link>
        <Link
          href={`/dashboard/statistics`}
          className={`p-2.5 mt-3 flex items-center rounded-lg px-4 duration-300 cursor-pointer border-[1px] border-transparent ${
            pathname &&
            pathname.includes('/statistics') &&
            'dark:bg-[#0077ff33] dark:border-blueaccent dark:text-blueaccent border-[1px] font-semibold bg-[#0077ff33] border-blueaccent text-blueaccent'
          } dark:hover:bg-[#0077ff33] dark:hover:border-blueaccent dark:hover:border-[1px]  dark:text-white hover:bg-[#0077ff33] hover:border-blueaccent hover:border-[1px]`}
        >
          <FaAlignLeft className="text-lg" />
          <span className="text-[17px] ml-4 ">Statistics (v2)</span>
        </Link>
        <div className="my-5 bg-[#0077ff1a] h-[1px]" />
        <Link
          href={`/dashboard/executors`}
          className={`p-2.5 mt-3 flex items-center rounded-lg px-4 duration-300 cursor-pointer border-[1px] border-transparent ${
            pathname &&
            pathname.includes('/executors') &&
            'dark:bg-[#0077ff33] dark:border-blueaccent dark:text-blueaccent border-[1px] font-semibold bg-[#0077ff33] border-blueaccent text-blueaccent'
          } dark:hover:bg-[#0077ff33] dark:hover:border-blueaccent dark:hover:border-[1px]  dark:text-white hover:bg-[#0077ff33] hover:border-blueaccent hover:border-[1px]`}
        >
          <FaRobot className="text-lg" />
          <span className="text-[17px] ml-4 ">Executors</span>
        </Link>
        <Link
          href={`/dashboard/analysis`}
          className={`p-2.5 mt-3 flex items-center rounded-lg px-4 duration-300 cursor-pointer border-[1px] border-transparent ${
            pathname &&
            pathname.includes('/analysis') &&
            'dark:bg-[#0077ff33] dark:border-blueaccent dark:text-blueaccent border-[1px] font-semibold bg-[#0077ff33] border-blueaccent text-blueaccent'
          } dark:hover:bg-[#0077ff33] dark:hover:border-blueaccent dark:hover:border-[1px]  dark:text-white hover:bg-[#0077ff33] hover:border-blueaccent hover:border-[1px]`}
        >
          <FaBackward className="text-lg" />
          <span className="text-[17px] ml-4 ">Analysis</span>
        </Link>
        <Link
          href={`/dashboard/executions`}
          className={`p-2.5 mt-3 flex items-center rounded-lg px-4 duration-300 cursor-pointer border-[1px] border-transparent ${
            pathname &&
            pathname.includes('/executions') &&
            'dark:bg-[#0077ff33] dark:border-blueaccent dark:text-blueaccent border-[1px] font-semibold bg-[#0077ff33] border-blueaccent text-blueaccent'
          } dark:hover:bg-[#0077ff33] dark:hover:border-blueaccent dark:hover:border-[1px]  dark:text-white hover:bg-[#0077ff33] hover:border-blueaccent hover:border-[1px]`}
        >
          <FaWifi className="text-lg" />
          <span className="text-[17px] ml-4 ">Live Executions</span>
        </Link>
        <Link
          href={`/dashboard/tables`}
          className={`p-2.5 mt-3 flex items-center rounded-lg px-4 duration-300 cursor-pointer border-[1px] border-transparent ${
            pathname &&
            pathname.includes('/tables') &&
            'dark:bg-[#0077ff33] dark:border-blueaccent dark:text-blueaccent border-[1px] font-semibold bg-[#0077ff33] border-blueaccent text-blueaccent'
          } dark:hover:bg-[#0077ff33] dark:hover:border-blueaccent dark:hover:border-[1px]  dark:text-white hover:bg-[#0077ff33] hover:border-blueaccent hover:border-[1px]`}
        >
          <FaDatabase className="text-lg" />
          <span className="text-[17px] ml-4 ">Tables</span>
        </Link>
        <Link
          href={`/dashboard/searchby`}
          className={`p-2.5 mt-3 flex items-center rounded-lg px-4 duration-300 cursor-pointer border-[1px] border-transparent ${
            pathname &&
            pathname.includes('/searchby') &&
            'dark:bg-[#0077ff33] dark:border-blueaccent dark:text-blueaccent border-[1px] font-semibold bg-[#0077ff33] border-blueaccent text-blueaccent'
          } dark:hover:bg-[#0077ff33] dark:hover:border-blueaccent dark:hover:border-[1px]  dark:text-white hover:bg-[#0077ff33] hover:border-blueaccent hover:border-[1px]`}
        >
          <FaSearch className="text-lg" />
          <span className="text-[17px] ml-4 ">Search By</span>
        </Link>
      </div>
    </div>
  );
}

export default Sidebar;

/**
 * Sidebar Component
 * -----------------
 * This component represents the sidebar menu for the application.
 * It provides navigation links to different sections of the web app.
 *
 * Props:
 * - sidebarOpen: A boolean to control the visibility of the sidebar.
 * - toggleSidebar: A function to toggle the sidebar's visibility.
 *
 * Contents:
 * - Application logo and title.
 * - Close button (only for small screens).
 * - Navigation links with icons.
 * - Links are conditionally styled based on the active route.
 *
 * Usage Example:
 * <Sidebar sidebarOpen={true} toggleSidebar={toggleFunction} />
 */
