import React from 'react';
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
} from 'react-router-dom';

import '@ant-design/v5-patch-for-react-19';
import '@styles/theme.scss';
import MapView from '@pages/MapView';

const App: React.FC = () => {
    return (
        <div>
            <Router>
                <Routes>
                    <Route path="/" element={<Navigate to="/map" />} />
                    <Route path="/map" element={<MapView />} />
                </Routes>
            </Router>
        </div>
    );
};

export default App;
