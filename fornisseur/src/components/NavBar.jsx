import React from 'react'

function NavBar() {
  return (
    <div>
  <ul className="icon-nav flex items-center gap-4">
    <li className="relative xl:hidden">
      <a className="text-xl  icon-hover cursor-pointer text-heading" id="headerCollapse" data-hs-overlay="#application-sidebar-brand" aria-controls="application-sidebar-brand" aria-label="Toggle navigation" href="javascript:void(0)">
        <i className="ti ti-menu-2 relative z-1" />
      </a>
    </li>
    <li className="relative">
      <div className="hs-dropdown relative inline-flex [--placement:bottom-left] sm:[--trigger:hover]">
        <a className="relative hs-dropdown-toggle inline-flex hover:text-gray-500 text-gray-300" href="#">
          <i className="ti ti-bell-ringing text-xl relative z-[1]" />
          <div className="absolute inline-flex items-center justify-center  text-white text-[11px] font-medium  bg-blue-600 w-2 h-2 rounded-full -top-[1px] -right-[6px]">
          </div>
        </a>
        <div className="card hs-dropdown-menu transition-[opacity,margin] rounded-md duration hs-dropdown-open:opacity-100 opacity-0 mt-2 min-w-max  w-[300px] hidden z-[12]" aria-labelledby="hs-dropdown-custom-icon-trigger">
          <div>
            <h3 className="text-gray-500 font-semibold text-base px-6 py-3">Notification</h3>
            <ul className="list-none  flex flex-col">
              <li>
                <a href="#" className="py-3 px-6 block hover:bg-gray-200">
                  <p className="text-sm text-gray-500 font-medium">Roman Joined the Team!</p>
                  <p className="text-xs text-gray-400 font-medium">Congratulate him</p>
                </a>
              </li>
              <li>
                <a href="#" className="py-3 px-6 block hover:bg-gray-200">
                  <p className="text-sm text-gray-500 font-medium">New message received</p>
                  <p className="text-xs text-gray-400 font-medium">Salma sent you new message</p>
                </a>
              </li>
              <li>
                <a href="#" className="py-3 px-6 block hover:bg-gray-200">
                  <p className="text-sm text-gray-500 font-medium">New Payment received</p>
                  <p className="text-xs text-gray-400 font-medium">Check your earnings</p>
                </a>
              </li>
              <li>
                <a href="#" className="py-3 px-6 block hover:bg-gray-200">
                  <p className="text-sm text-gray-500 font-medium">Jolly completed tasks</p>
                  <p className="text-xs text-gray-400 font-medium">Assign her new tasks</p>
                </a>
              </li>
              <li>
                <a href="#" className="py-3 px-6 block hover:bg-gray-200">
                  <p className="text-sm text-gray-500 font-medium">Roman Joined the Team!</p>
                  <p className="text-xs text-gray-400 font-medium">Congratulate him</p>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </li>
  </ul>
  <div className="flex items-center gap-4">
    <div className="hs-dropdown relative inline-flex [--placement:bottom-right] sm:[--trigger:hover]">
      <a className="relative hs-dropdown-toggle cursor-pointer align-middle rounded-full">
        <img className="object-cover w-9 h-9 rounded-full" src="./assets/images/profile/user-1.jpg" alt aria-hidden="true" />
      </a>
      <div className="card hs-dropdown-menu transition-[opacity,margin] rounded-md duration hs-dropdown-open:opacity-100 opacity-0 mt-2 min-w-max  w-[200px] hidden z-[12]" aria-labelledby="hs-dropdown-custom-icon-trigger">
        <div className="card-body p-0 py-2">
          <a href="javscript:void(0)" className="flex gap-2 items-center font-medium px-4 py-1.5 hover:bg-gray-200 text-gray-400">
            <i className="ti ti-user  text-xl " />
            <p className="text-sm ">My Profile</p>
          </a>
          <a href="javscript:void(0)" className="flex gap-2 items-center font-medium px-4 py-1.5 hover:bg-gray-200 text-gray-400">
            <i className="ti ti-mail  text-xl" />
            <p className="text-sm ">My Account</p>
          </a>
          <a href="javscript:void(0)" className="flex gap-2 items-center font-medium px-4 py-1.5 hover:bg-gray-200 text-gray-400">
            <i className="ti ti-list-check  text-xl " />
            <p className="text-sm ">My Task</p>
          </a>
          <div className="px-4 mt-[7px] grid">
            <a href="../../pages/authentication-login.html" className="btn-outline-primary font-medium text-[15px] w-full hover:bg-blue-600 hover:text-white">Logout</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default NavBar
