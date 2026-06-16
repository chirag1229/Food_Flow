
import { ChevronsRight } from "lucide-react";
import { Link } from "react-router";

interface ParentLink {
  name: string;
  to: string;
}

interface BreadcrumbProps {
  pageTitle: string;
  parentLinks?: ParentLink[];
}

const PageBreadcrumb: React.FC<BreadcrumbProps> = ({ pageTitle, parentLinks }) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
      <nav>
        <ol className="flex items-center gap-1.5 me-2">
          <li>
            <Link
              className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400"
              to="/"
            >
              Home
              <ChevronsRight className="w-5 h-5 text-gray-800 dark:text-white/90" />
            </Link>
          </li>
          {parentLinks && parentLinks.map((link, _idx) => (
            <li key={link.to} className="flex items-center">
              <Link
                className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400"
                to={link.to}
              >
                {link.name}
                <ChevronsRight className="w-5 h-5 text-gray-800 dark:text-white/90" />
              </Link>
            </li>
          ))}
          <li className="text-sm text-gray-800 dark:text-white/90">
            {pageTitle}
          </li>
        </ol>
      </nav>
    </div>
  );
};

export default PageBreadcrumb;
