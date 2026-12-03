import React from "react";

const Panel = (props) => {
    const { children, width, noPadding,  className = "", style, ...panelProps } = props;
    
    return (
        <section {...panelProps} style={{ width: width || '100%', ...style }} className={`mb-4 rounded-lg border border-slate-200 bg-white ${!noPadding ? 'p-2' : 'p-0'} shadow-sm ${className}`}>
            {children}
        </section>
    );
}

export default Panel;