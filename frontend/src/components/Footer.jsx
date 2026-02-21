// Footer component
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white shadow-md border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-primary mb-3">Smart Complaint System</h3>
            <p className="text-gray-600 text-sm">
              Efficient complaint management system for educational institutions.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a href="#" className="hover:text-primary">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Contact Info</h4>
            <p className="text-sm text-gray-600">
              Email: info@complaint.edu
            </p>
            <p className="text-sm text-gray-600">
              Phone: +91 XXXXXXXXXX
            </p>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-600 text-sm">
          <p>
            &copy; {currentYear} Smart Complaint System. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
