import React from 'react';

const PageLayout = ({ 
  children, 
  title, 
  subtitle, 
  icon: Icon,
  maxWidth = "7xl",
  actions,
  titleActions,
  customPadding,
  bgColor = "bg-gray-50"
}) => {
  return (
    <main className={`flex-1 overflow-y-auto ${bgColor} ${customPadding || 'pt-[100px]'}`}>
      <div className={`max-w-${maxWidth} mx-auto p-6`}>
        {/* Optional Header */}
        {title && (
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {Icon && <Icon className="w-8 h-8 text-blue-600" />}
                <div>
                  <h1 className="text-3xl font-semibold text-gray-800">{title}</h1>
                  {subtitle && <p className="text-gray-600 mt-2">{subtitle}</p>}
                </div>
              </div>
              {actions && <div>{actions}</div>}
            </div>
            {titleActions && <div className="mt-4">{titleActions}</div>}
          </div>
        )}
        
        {/* Page Content */}
        {children}
      </div>
    </main>
  );
};

export default PageLayout;

