import HomePage from '../pages/HomePage';
import Privacy from '../pages/PrivacyPage';
import NotFoundPage from '../pages/NotFoundPage';
import SpeedDrills from '../pages/SpeedDrills';

// To add a page: create it in src/pages, import it, add one line here.
export const routes = {
  '/': HomePage,
  '/privacy': Privacy,
  '/drills': SpeedDrills,

};

export const NotFound = NotFoundPage;