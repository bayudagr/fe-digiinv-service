import React, { createContext, useState, useCallback, useContext, useMemo } from 'react';
import PropTypes from 'prop-types';

const AppContext = createContext({});
const { Provider } = AppContext;

export const Consumer = AppContext.Consumer;

export const AppProvider = ({ children, initialState = {} }) => {
    const [state, setActualState] = useState(initialState);

    const setState = useCallback((newState, preUpdate) => {
        setActualState((prevState) => {
            if (preUpdate && typeof preUpdate === 'function') {
                preUpdate();
            }
            return { ...prevState, ...newState };
        });
    }, []);

    const appContextValue = useMemo(
        () => ({
            globalState: state,
            setState,
        }),
        [state, setState]
    );

    return <Provider value={appContextValue}>{children}</Provider>;
};

export const useAppContext = () => useContext(AppContext);

AppProvider.propTypes = {
    children: PropTypes.node.isRequired,
    initialState: PropTypes.object,
};

AppProvider.defaultProps = {
    initialState: {},
};

export default AppContext;
