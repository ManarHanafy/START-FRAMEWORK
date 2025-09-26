import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { NavLink } from 'react-router-dom'

const navigation = [
  { name: 'ABOUT', href: '/about', current: true},
  { name: 'PORTFOLIO', href: '/portfolio', current: false },
  { name: 'CONTACT', href: '/contact', current: false },
]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Example() {
  return (
    <Disclosure as="nav" className="relative bg-gray-800">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            {/* Mobile menu button*/}
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500">
              <span className="absolute -inset-0.5" />
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
              <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
            </DisclosureButton>
          </div>
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex shrink-0 items-center me-auto">
              <h1 className=" font-bold px-24 text-3xl text-white"><a href="/">START FRAMEWORK</a></h1>
            </div>
            <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-4">
                {navigation.map((item) => (
                    <NavLink className={({isActive})=>isActive ? "bg-[#1abc9c] text-white rounded-md px-3 py-2 text-sm font-medium" :"text-gray-300 hover:bg-white/5 hover:text-white','rounded-md px-3 py-2 text-sm font-medium" } to={item.href}> <a 
                    key={item.name}
                    href={item.href}
                  >
                    {item.name}
                  </a></NavLink>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <DisclosurePanel className="sm:hidden">
        <div className="space-y-1 px-2 pt-2 pb-3 ">
          {navigation.map((item) => (
            <NavLink className={({isActive})=>isActive ? "bg-[#1abc9c] text-white rounded-md block px-3 py-2 text-sm font-medium" :"text-gray-300 hover:bg-white/5 hover:text-white','rounded-md block px-3 py-2 text-sm font-medium" } to={item.href}><DisclosureButton
              key={item.name}
              as="a"
              href={item.href}
            >
              {item.name}
            </DisclosureButton></NavLink>
          ))}
        </div>
      </DisclosurePanel>
    </Disclosure>
  )
}

 
       