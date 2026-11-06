
function Footer() {
  return (
    <footer className="mt-12 border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">

          {/* Copyright */}
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} All rights reserved.
          </p>

          {/* Branding */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">
              Powered by
            </span>

            <span className="text-lg font-extrabold tracking-wider text-blue-600">
              ADIX
            </span>

            <span className="text-blue-400">✦</span>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
