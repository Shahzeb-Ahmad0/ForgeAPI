import "../styles/Footer.css";

function Footer() {
  return (
    <>
    <footer className="border-t border-[#DFE1E6] bg-white  footerCustom">
      <div className="mx-auto max-w-7xl px-8 py-16">

        <div className="grid grid-cols-2 gap-10  border-[#DFE1E6] pb-12 md:grid-cols-3 lg:grid-cols-5">
          <div>
            <h2 className="text-2xl font-bold text-[#172B4D]">
              Forge<span className="text-[#0052CC]">API</span>
            </h2>

            <p className="mt-4 text-sm leading-6 text-[#5E6C84]">
              Discover, test and integrate public APIs from one modern platform.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#172B4D]">
              Product
            </h3>

            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-[#42526E] hover:text-[#0C66E4]">API Hub</a></li>
              <li><a href="#" className="text-[#42526E] hover:text-[#0C66E4]">Live Testing</a></li>
              <li><a href="#" className="text-[#42526E] hover:text-[#0C66E4]">Collections</a></li>
              <li><a href="#" className="text-[#42526E] hover:text-[#0C66E4]">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#172B4D]">
              Developers
            </h3>

            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-[#42526E] hover:text-[#0C66E4]">Documentation</a></li>
              <li><a href="#" className="text-[#42526E] hover:text-[#0C66E4]">Tutorials</a></li>
              <li><a href="#" className="text-[#42526E] hover:text-[#0C66E4]">API Status</a></li>
              <li><a href="#" className="text-[#42526E] hover:text-[#0C66E4]">Changelog</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#172B4D]">
              Company
            </h3>

            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-[#42526E] hover:text-[#0C66E4]">About</a></li>
              <li><a href="#" className="text-[#42526E] hover:text-[#0C66E4]">Blog</a></li>
              <li><a href="#" className="text-[#42526E] hover:text-[#0C66E4]">Careers</a></li>
              <li><a href="#" className="text-[#42526E] hover:text-[#0C66E4]">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#172B4D]">
              Legal
            </h3>

            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-[#42526E] hover:text-[#0C66E4]">Privacy</a></li>
              <li><a href="#" className="text-[#42526E] hover:text-[#0C66E4]">Terms</a></li>
              <li><a href="#" className="text-[#42526E] hover:text-[#0C66E4]">Cookies</a></li>
              <li><a href="#" className="text-[#42526E] hover:text-[#0C66E4]">Security</a></li>
            </ul>
          </div>

        </div>

            <div className="flex flex-col items-center justify-between gap-6 pt-8 text-sm text-[#5E6C84] md:flex-row">

                <p>
                    © {new Date().getFullYear()} ForgeAPI. All rights reserved.
                </p>

                <div className="flex items-center gap-6">
                    <a href="#" className="hover:text-[#0C66E4]">GitHub</a>
                    <a href="#" className="hover:text-[#0C66E4]">LinkedIn</a>
                    <a href="#" className="hover:text-[#0C66E4]">Twitter</a>
                    <a href="#" className="hover:text-[#0C66E4]">Discord</a>
                </div>
            </div>

      </div>
    </footer>
    </>
  );
}

export default Footer;