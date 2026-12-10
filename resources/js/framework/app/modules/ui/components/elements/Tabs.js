import React from 'react';
import Grid from './Grid';
import Icon from './Icon';

export const Tabs = ({ tabs, activeTab, onTabChange, className = '' }) => {
  return (
    <div className={`inline-flex bg-white border-b border-slate-200 w-full ${className}`}>
      <Grid container spacing={0} style={{ width: 'fit-content' }}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <Grid item key={tab.key} xs={12}>
              <button
                type="button"
                onClick={() => onTabChange(tab.key)}
                className={`w-auto flex items-center gap-1 px-3 py-2 text-left text-sm border-b-2 border-transparent transition-all ${isActive
                  ? 'border-indigo-600 text-indigo-700 font-medium bg-white font-semibold'
                  : 'text-slate-500 hover:text-indigo-600 hover:border-indigo-100'}`}
              >
                <Icon name={tab.icon} size="sm" />
                <span className="font-medium">{tab.label}</span>
              </button>
            </Grid>
          );
        })}
      </Grid>
    </div>
  );
};

export default Tabs;
