import React from 'react'

function LayoutF() {
  return (
    <div>
  <div classname="grid grid-cols-1 lg:grid-cols-3 lg:gap-x-6 gap-x-0 lg:gap-y-0 gap-y-6">
    <div classname="col-span-2">
      <div classname="card">
        <div classname="card-body">
          <div classname="flex  justify-between mb-5">
            <h4 classname="text-gray-500 text-lg font-semibold sm:mb-0 mb-2">Profit &amp; Expenses</h4>
            <div classname="hs-dropdown relative inline-flex [--placement:bottom-right] sm:[--trigger:hover]">
              <a classname="relative hs-dropdown-toggle cursor-pointer align-middle rounded-full">
                <i classname="ti ti-dots-vertical text-2xl text-gray-400">
                </i></a><i classname="ti ti-dots-vertical text-2xl text-gray-400">
                <div classname="card hs-dropdown-menu transition-[opacity,margin] rounded-md duration hs-dropdown-open:opacity-100 opacity-0 mt-2 min-w-max  w-[150px] hidden z-[12]" aria-labelledby="hs-dropdown-custom-icon-trigger">
                  <div classname="card-body p-0 py-2">
                    <a href="javscript:void(0)" classname="flex gap-2 items-center font-medium px-4 py-2.5 hover:bg-gray-200 text-gray-400">
                      <p classname="text-sm ">Action</p>
                    </a>
                    <a href="javscript:void(0)" classname="flex gap-2 items-center font-medium px-4 py-2.5 hover:bg-gray-200 text-gray-400">
                      <p classname="text-sm ">Another Action</p>
                    </a>
                    <a href="javscript:void(0)" classname="flex gap-2 items-center font-medium px-4 py-2.5 hover:bg-gray-200 text-gray-400">
                      <p classname="text-sm ">Something else here</p>
                    </a>
                  </div>
                </div>
              </i></div><i classname="ti ti-dots-vertical text-2xl text-gray-400">
            </i></div><i classname="ti ti-dots-vertical text-2xl text-gray-400">
            <div id="profit">
            </div>
          </i></div><i classname="ti ti-dots-vertical text-2xl text-gray-400">
        </i></div><i classname="ti ti-dots-vertical text-2xl text-gray-400">
        <div classname="flex flex-col gap-6">
          <div classname="card">
            <div classname="card-body">
              <h4 classname="text-gray-500 text-lg font-semibold mb-4">Traffic Distribution</h4>
              <div classname="flex items-center justify-between gap-12">
                <div>
                  <h3 classname="text-[22px] font-semibold text-gray-500 mb-4">$36,358</h3>
                  <div classname="flex items-center gap-1 mb-3">
                    <span classname="flex items-center justify-center w-5 h-5 rounded-full bg-teal-400">
                      <i classname="ti ti-arrow-up-left text-teal-500">
                      </i></span><i classname="ti ti-arrow-up-left text-teal-500">
                      <p classname="text-gray-500 text-sm font-normal ">+9%</p>
                      <p classname="text-gray-400 text-sm font-normal text-nowrap">last year</p>
                    </i></div><i classname="ti ti-arrow-up-left text-teal-500">
                    <div classname="flex gap-4">
                      <div classname="flex gap-2 items-center">
                        <span classname="w-2 h-2 rounded-full bg-blue-600">
                          <p classname="text-gray-400 font-normal text-xs">Oragnic</p>
                        </span></div>
                      <div classname="flex gap-2 items-center">
                        <span classname="w-2 h-2 rounded-full bg-red-500">
                          <p classname="text-gray-400 font-normal text-xs"> Refferal</p>
                        </span></div>
                    </div>
                  </i></div><i classname="ti ti-arrow-up-left text-teal-500">
                  <div classname="flex  items-center">
                    <div id="grade">
                    </div>
                  </div>
                </i></div><i classname="ti ti-arrow-up-left text-teal-500">
              </i></div><i classname="ti ti-arrow-up-left text-teal-500">
              <div classname="card">
                <div classname="card-body">
                  <div classname="flex gap-6 items-center justify-between">
                    <div classname="flex flex-col gap-4">
                      <h4 classname="text-gray-500 text-lg font-semibold">Product Sales</h4>
                      <div classname="flex flex-col gap-4">
                        <h3 classname="text-[22px] font-semibold text-gray-500">$6,820</h3>
                        <div classname="flex items-center gap-1">
                          <span classname="flex items-center justify-center w-5 h-5 rounded-full bg-red-400">
                            <i classname="ti ti-arrow-down-right text-red-500">
                            </i></span><i classname="ti ti-arrow-down-right text-red-500">
                            <p classname="text-gray-500 text-sm font-normal ">+9%</p>
                            <p classname="text-gray-400 text-sm font-normal text-nowrap">last year</p>
                          </i></div><i classname="ti ti-arrow-down-right text-red-500">
                        </i></div><i classname="ti ti-arrow-down-right text-red-500">
                      </i></div><i classname="ti ti-arrow-down-right text-red-500">
                      <div classname="w-11 h-11 flex justify-center items-center rounded-full bg-red-500 text-white self-start">
                        <i classname="ti ti-currency-dollar text-xl">
                        </i></div><i classname="ti ti-currency-dollar text-xl">
                      </i></i></div><i classname="ti ti-arrow-down-right text-red-500"><i classname="ti ti-currency-dollar text-xl">
                    </i></i></div><i classname="ti ti-arrow-down-right text-red-500"><i classname="ti ti-currency-dollar text-xl">
                    <div id="earning">
                    </div>
                  </i></i></div><i classname="ti ti-arrow-down-right text-red-500"><i classname="ti ti-currency-dollar text-xl">
                </i></i></i></div><i classname="ti ti-arrow-up-left text-teal-500"><i classname="ti ti-arrow-down-right text-red-500"><i classname="ti ti-currency-dollar text-xl">
                <div classname="grid grid-cols-1 lg:grid-cols-3 lg:gap-x-6 gap-x-0 lg:gap-y-0 gap-y-6">
                  <div classname="card">
                    <div classname="card-body">
                      <h4 classname="text-gray-500 text-lg font-semibold mb-5">Upcoming Schedules</h4>
                      <ul classname="timeline-widget relative">
                        <li classname="timeline-item flex relative overflow-hidden min-h-[70px]">
                          <div classname="timeline-time text-gray-500 text-sm min-w-[90px] py-[6px] pr-4 text-end">
                            9:30 am
                          </div>
                          <div classname="timeline-badge-wrap flex flex-col items-center ">
                            <div classname="timeline-badge w-3 h-3 rounded-full shrink-0 bg-transparent border-2 border-blue-600 my-[10px]">
                            </div>
                            <div classname="timeline-badge-border block h-full w-[1px] bg-gray-100">
                            </div>
                            <div classname="timeline-desc py-[6px] px-4">
                              <p classname="text-gray-500 text-sm font-normal">Payment received from John Doe of $385.90</p>
                            </div>
                          </div></li>
                        <li classname="timeline-item flex relative overflow-hidden min-h-[70px]">
                          <div classname="timeline-time text-gray-500 min-w-[90px] py-[6px] text-sm pr-4 text-end">
                            10:00 am
                          </div>
                          <div classname="timeline-badge-wrap flex flex-col items-center ">
                            <div classname="timeline-badge w-3 h-3 rounded-full shrink-0 bg-transparent border-2 border-blue-300 my-[10px]">
                            </div>
                            <div classname="timeline-badge-border block h-full w-[1px] bg-gray-100">
                            </div>
                            <div classname="timeline-desc py-[6px] px-4 text-sm">
                              <p classname="text-gray-500  font-semibold">New sale recorded</p>
                              <a href="javascript:void('')" classname="text-blue-600">#ML-3467</a>
                            </div>
                          </div></li>
                        <li classname="timeline-item flex relative overflow-hidden min-h-[70px]">
                          <div classname="timeline-time text-gray-500 min-w-[90px] text-sm py-[6px] pr-4 text-end">
                            12:00 am
                          </div>
                          <div classname="timeline-badge-wrap flex flex-col items-center ">
                            <div classname="timeline-badge w-3 h-3 rounded-full shrink-0 bg-transparent border-2 border-teal-500 my-[10px]">
                            </div>
                            <div classname="timeline-badge-border block h-full w-[1px] bg-gray-100">
                            </div>
                            <div classname="timeline-desc py-[6px] px-4">
                              <p classname="text-gray-500 text-sm font-normal">Payment was made of $64.95 to Michael</p>
                            </div>
                          </div></li>
                        <li classname="timeline-item flex relative overflow-hidden min-h-[70px]">
                          <div classname="timeline-time text-gray-500 min-w-[90px] text-sm py-[6px] pr-4 text-end">
                            9:30 am
                          </div>
                          <div classname="timeline-badge-wrap flex flex-col items-center ">
                            <div classname="timeline-badge w-3 h-3 rounded-full shrink-0 bg-transparent border-2 border-yellow-500 my-[10px]">
                            </div>
                            <div classname="timeline-badge-border block h-full w-[1px] bg-gray-100">
                            </div>
                            <div classname="timeline-desc py-[6px] px-4 text-sm">
                              <p classname="text-gray-500 font-semibold">New sale recorded</p>
                              <a href="javascript:void('')" classname="text-blue-600">#ML-3467</a>
                            </div>
                          </div></li>
                        <li classname="timeline-item flex relative overflow-hidden min-h-[70px]">
                          <div classname="timeline-time text-gray-500 text-sm min-w-[90px] py-[6px] pr-4 text-end">
                            9:30 am
                          </div>
                          <div classname="timeline-badge-wrap flex flex-col items-center ">
                            <div classname="timeline-badge w-3 h-3 rounded-full shrink-0 bg-transparent border-2 border-red-500 my-[10px]">
                            </div>
                            <div classname="timeline-badge-border block h-full w-[1px] bg-gray-100">
                            </div>
                            <div classname="timeline-desc py-[6px] px-4">
                              <p classname="text-gray-500 text-sm font-semibold">New arrival recorded</p>
                            </div>
                          </div></li>
                        <li classname="timeline-item flex relative overflow-hidden">
                          <div classname="timeline-time text-gray-500 text-sm min-w-[90px] py-[6px] pr-4 text-end">
                            12:00 am
                          </div>
                          <div classname="timeline-badge-wrap flex flex-col items-center ">
                            <div classname="timeline-badge w-3 h-3 rounded-full shrink-0 bg-transparent border-2 border-teal-500 my-[10px]">
                            </div>
                            <div classname="timeline-badge-border block h-full w-[1px] bg-gray-100">
                            </div>
                            <div classname="timeline-desc py-[6px] px-4">
                              <p classname="text-gray-500 text-sm font-normal">Payment Done</p>
                            </div>
                          </div></li>							
                      </ul>
                    </div>
                  </div>
                  <div classname="col-span-2">
                    <div classname="card h-full">
                      <div classname="card-body">
                        <h4 classname="text-gray-500 text-lg font-semibold mb-5">Top Paying Clients</h4>
                        <div classname="relative overflow-x-auto">
                          {'{'}/* table */{'}'}
                          <table classname="text-left w-full whitespace-nowrap text-sm text-gray-500">
                            <thead>
                              <tr classname="text-sm">
                                <th scope="col" classname="p-4 font-semibold">Profile</th>
                                <th scope="col" classname="p-4 font-semibold">Hour Rate</th>
                                <th scope="col" classname="p-4 font-semibold">Extra classes</th>
                                <th scope="col" classname="p-4 font-semibold">Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td classname="p-4 text-sm">
                                  <div classname="flex gap-6 items-center">
                                    <div classname="h-12 w-12 inline-block"><img src="./assets/images/profile/user-1.jpg" alt classname="rounded-full w-100" /></div>
                                    <div classname="flex flex-col gap-1 text-gray-500">
                                      <h3 classname=" font-bold">Mark J. Freeman</h3>
                                      <span classname="font-normal">Prof. English</span>
                                    </div>
                                  </div>
                                </td>
                                <td classname="p-4">
                                  <h3 classname="font-medium">$150/hour</h3>
                                </td>
                                <td classname="p-4">
                                  <h3 classname="font-medium text-teal-500">+53</h3>
                                </td>
                                <td classname="p-4">
                                  <span classname="inline-flex items-center py-2 px-4 rounded-3xl font-semibold bg-teal-400 text-teal-500">Available</span>
                                </td>
                              </tr>
                              <tr>
                                <td classname="p-4 text-sm">
                                  <div classname="flex gap-6 items-center">
                                    <div classname="h-12 w-12 inline-block"><img src="./assets/images/profile/user-2.jpg" alt classname="rounded-full w-100" /></div>
                                    <div classname="flex flex-col gap-1 text-gray-500">
                                      <h3 classname=" font-bold">Nina R. Oldman</h3>
                                      <span classname="font-normal">Prof. History</span>
                                    </div>
                                  </div>
                                </td>
                                <td classname="p-4">
                                  <h3 classname="font-medium">$150/hour</h3>
                                </td>
                                <td classname="p-4">
                                  <h3 classname="font-medium text-teal-500">+68</h3>
                                </td>
                                <td classname="p-4">
                                  <span classname="inline-flex items-center py-2 px-4 rounded-3xl font-semibold bg-blue-500 text-blue-600">In Class</span>
                                </td>
                              </tr>
                              <tr>
                                <td classname="p-4 text-sm">
                                  <div classname="flex gap-6 items-center">
                                    <div classname="h-12 w-12 inline-block"><img src="./assets/images/profile/user-3.jpg" alt classname="rounded-full w-100" /></div>
                                    <div classname="flex flex-col gap-1 text-gray-500">
                                      <h3 classname=" font-bold">Arya H. Shah</h3>
                                      <span classname="font-normal">Prof. Maths</span>
                                    </div>
                                  </div>
                                </td>
                                <td classname="p-4">
                                  <h3 classname="font-medium">$150/hour</h3>
                                </td>
                                <td classname="p-4">
                                  <h3 classname="font-medium text-teal-500">+94</h3>
                                </td>
                                <td classname="p-4">
                                  <span classname="inline-flex items-center py-2 px-4 rounded-3xl font-semibold bg-red-400 text-red-500">Absent</span>
                                </td>
                              </tr>
                              <tr>
                                <td classname="p-4 text-sm">
                                  <div classname="flex gap-6 items-center">
                                    <div classname="h-12 w-12 inline-block"><img src="./assets/images/profile/user-4.jpg" alt classname="rounded-full w-100" /></div>
                                    <div classname="flex flex-col gap-1 text-gray-500">
                                      <h3 classname=" font-bold">June R. Smith</h3>
                                      <span classname="font-normal">Prof. Arts</span>
                                    </div>
                                  </div>
                                </td>
                                <td classname="p-4">
                                  <h3 classname="font-medium">$150/hour</h3>
                                </td>
                                <td classname="p-4">
                                  <h3 classname="font-medium text-teal-500">+27</h3>
                                </td>
                                <td classname="p-4">
                                  <span classname="inline-flex items-center py-2 px-4 rounded-3xl font-semibold bg-yellow-400 text-yellow-500">Absent</span>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>									
                      </div>
                    </div>
                  </div>
                </div>
                <div classname="grid grid-cols-1 xl:grid-cols-4 lg:grid-cols-2 gap-6">
                  <div classname="card overflow-hidden">
                    <div classname="relative">
                      <a href="javascript:void(0)">
                        <img src="./assets/images/products/product-1.jpg" alt="product_img" classname="w-full" />
                      </a>
                      <a href="javascript:void(0)" classname="bg-blue-600 w-8 h-8 flex justify-center items-center text-white rounded-full absolute bottom-0 right-0 mr-4 -mb-3">
                        <i classname="ti ti-basket text-base">
                        </i></a><i classname="ti ti-basket text-base">
                      </i></div><i classname="ti ti-basket text-base">
                      <div classname="card-body">
                        <h6 classname="text-base font-semibold text-gray-500 mb-1">Boat Headphone</h6>
                        <div classname="flex justify-between">
                          <div classname="flex gap-2 items-center ">
                            <h6 classname=" text-gray-500 font-semibold text-base">$50</h6>
                            <span classname="text-gray-400 font-medium text-sm opacity-80">
                              <del>$65</del>
                            </span>
                          </div>
                          <ul classname="list-none flex gap-1">
                            <li>
                              <a href="javascript:void(0)">
                                <i classname="ti ti-star-filled text-yellow-500 text-sm">
                                </i></a><i classname="ti ti-star-filled text-yellow-500 text-sm">
                              </i></li><i classname="ti ti-star-filled text-yellow-500 text-sm">
                              <li>
                                <a href="javascript:void(0)">
                                  <i classname="ti ti-star-filled text-yellow-500 text-sm">
                                  </i></a><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                </i></li><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                <li>
                                  <a href="javascript:void(0)">
                                    <i classname="ti ti-star-filled text-yellow-500 text-sm">
                                    </i></a><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                  </i></li><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                  <li>
                                    <a href="javascript:void(0)">
                                      <i classname="ti ti-star text-yellow-500 text-sm">
                                      </i></a><i classname="ti ti-star text-yellow-500 text-sm">
                                    </i></li><i classname="ti ti-star text-yellow-500 text-sm">
                                    <li>
                                      <a href="javascript:void(0)">
                                        <i classname="ti ti-star text-yellow-500 text-sm">
                                        </i></a><i classname="ti ti-star text-yellow-500 text-sm">
                                      </i></li><i classname="ti ti-star text-yellow-500 text-sm">
                                    </i></i></i></i></i></ul><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
                                  </i></i></i></i></i></div><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
                                </i></i></i></i></i></div><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
                              </i></i></i></i></i></i></div><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
                            <div classname="card overflow-hidden">
                              <div classname="relative">
                                <a href="javascript:void(0)">
                                  <img src="./assets/images/products/product-2.jpg" alt="product_img" classname="w-full" />
                                </a>
                                <a href="javascript:void(0)" classname="bg-blue-600 w-8 h-8 flex justify-center items-center text-white rounded-full absolute bottom-0 right-0 mr-4 -mb-3">
                                  <i classname="ti ti-basket text-base">
                                  </i></a><i classname="ti ti-basket text-base">
                                </i></div><i classname="ti ti-basket text-base">
                                <div classname="card-body">
                                  <h6 classname="text-base font-semibold text-gray-500 mb-1">MacBook Air Pro</h6>
                                  <div classname="flex justify-between">
                                    <div classname="flex gap-2 items-center">
                                      <h6 classname="text-base text-gray-500 font-semibold">$650</h6>
                                      <span classname="text-gray-400 text-sm opacity-80">
                                        <del>$900</del>
                                      </span>
                                    </div>
                                    <ul classname="list-none flex gap-1">
                                      <li>
                                        <a href="javascript:void(0)">
                                          <i classname="ti ti-star-filled text-yellow-500 text-sm">
                                          </i></a><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                        </i></li><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                        <li>
                                          <a href="javascript:void(0)">
                                            <i classname="ti ti-star-filled text-yellow-500 text-sm">
                                            </i></a><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                          </i></li><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                          <li>
                                            <a href="javascript:void(0)">
                                              <i classname="ti ti-star-filled text-yellow-500 text-sm">
                                              </i></a><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                            </i></li><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                            <li>
                                              <a href="javascript:void(0)">
                                                <i classname="ti ti-star text-yellow-500 text-sm">
                                                </i></a><i classname="ti ti-star text-yellow-500 text-sm">
                                              </i></li><i classname="ti ti-star text-yellow-500 text-sm">
                                              <li>
                                                <a href="javascript:void(0)">
                                                  <i classname="ti ti-star text-yellow-500 text-sm">
                                                  </i></a><i classname="ti ti-star text-yellow-500 text-sm">
                                                </i></li><i classname="ti ti-star text-yellow-500 text-sm">
                                              </i></i></i></i></i></ul><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
                                            </i></i></i></i></i></div><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
                                          </i></i></i></i></i></div><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
                                        </i></i></i></i></i></i></div><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
                                      <div classname="card overflow-hidden">
                                        <div classname="relative">
                                          <a href="javascript:void(0)">
                                            <img src="./assets/images/products/product-3.jpg" alt="product_img" classname="w-full" />
                                          </a>
                                          <a href="javascript:void(0)" classname="bg-blue-600 w-8 h-8 flex justify-center items-center text-white rounded-full absolute bottom-0 right-0 mr-4 -mb-3">
                                            <i classname="ti ti-basket text-base">
                                            </i></a><i classname="ti ti-basket text-base">
                                          </i></div><i classname="ti ti-basket text-base">
                                          <div classname="card-body">
                                            <h6 classname="text-base font-semibold text-gray-500 mb-1">Red Valvet Dress</h6>
                                            <div classname="flex justify-between">
                                              <div classname="flex gap-2 items-center">
                                                <h6 classname="text-base text-gray-500 font-semibold">$150</h6>
                                                <span classname="text-gray-400 text-sm opacity-80">
                                                  <del>$200</del>
                                                </span>
                                              </div>
                                              <ul classname="list-none flex gap-1">
                                                <li>
                                                  <a href="javascript:void(0)">
                                                    <i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                    </i></a><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                  </i></li><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                  <li>
                                                    <a href="javascript:void(0)">
                                                      <i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                      </i></a><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                    </i></li><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                    <li>
                                                      <a href="javascript:void(0)">
                                                        <i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                        </i></a><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                      </i></li><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                      <li>
                                                        <a href="javascript:void(0)">
                                                          <i classname="ti ti-star text-yellow-500 text-sm">
                                                          </i></a><i classname="ti ti-star text-yellow-500 text-sm">
                                                        </i></li><i classname="ti ti-star text-yellow-500 text-sm">
                                                        <li>
                                                          <a href="javascript:void(0)">
                                                            <i classname="ti ti-star text-yellow-500 text-sm">
                                                            </i></a><i classname="ti ti-star text-yellow-500 text-sm">
                                                          </i></li><i classname="ti ti-star text-yellow-500 text-sm">
                                                        </i></i></i></i></i></ul><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
                                                      </i></i></i></i></i></div><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
                                                    </i></i></i></i></i></div><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
                                                  </i></i></i></i></i></i></div><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
                                                <div classname="card overflow-hidden">
                                                  <div classname="relative">
                                                    <a href="javascript:void(0)">
                                                      <img src="./assets/images/products/product-4.jpg" alt="product_img" classname="w-full" />
                                                    </a>
                                                    <a href="javascript:void(0)" classname="bg-blue-600 w-8 h-8 flex justify-center items-center text-white rounded-full absolute bottom-0 right-0 mr-4 -mb-3">
                                                      <i classname="ti ti-basket text-base">
                                                      </i></a><i classname="ti ti-basket text-base">
                                                    </i></div><i classname="ti ti-basket text-base">
                                                    <div classname="card-body">
                                                      <h6 classname="text-base font-semibold text-gray-500 mb-1">Cute Soft Teddybear</h6>
                                                      <div classname="flex justify-between">
                                                        <div classname="flex gap-2 items-center">
                                                          <h6 classname="text-base text-gray-500 font-semibold">$285</h6>
                                                          <span classname="text-gray-400 text-sm">
                                                            <del>$345</del>
                                                          </span>
                                                        </div>
                                                        <ul classname="list-none flex gap-1">
                                                          <li>
                                                            <a href="javascript:void(0)">
                                                              <i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                              </i></a><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                            </i></li><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                            <li>
                                                              <a href="javascript:void(0)">
                                                                <i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                                </i></a><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                              </i></li><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                              <li>
                                                                <a href="javascript:void(0)">
                                                                  <i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                                  </i></a><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                                </i></li><i classname="ti ti-star-filled text-yellow-500 text-sm">
                                                                <li>
                                                                  <a href="javascript:void(0)">
                                                                    <i classname="ti ti-star text-yellow-500 text-sm">
                                                                    </i></a><i classname="ti ti-star text-yellow-500 text-sm">
                                                                  </i></li><i classname="ti ti-star text-yellow-500 text-sm">
                                                                  <li>
                                                                    <a href="javascript:void(0)">
                                                                      <i classname="ti ti-star text-yellow-500 text-sm">
                                                                      </i></a><i classname="ti ti-star text-yellow-500 text-sm">
                                                                    </i></li><i classname="ti ti-star text-yellow-500 text-sm">
                                                                  </i></i></i></i></i></ul><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
                                                                </i></i></i></i></i></div><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
                                                              </i></i></i></i></i></div><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
                                                            </i></i></i></i></i></i></div><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
                                                        </i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></div><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
                        </i></i></i></i></i></i></i></i></div><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star-filled text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm"><i classname="ti ti-star text-yellow-500 text-sm">
    </i></i></i></i></i></i></div></div>
    </div>

  )
}

export default LayoutF
