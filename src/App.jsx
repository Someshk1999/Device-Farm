import bgImage from './assets/DeviceFarm.png';
import { Typography, Icon } from 'pixel-react';

function App() {
  return (
    <div className="app-container" style={{ backgroundImage: `url(${bgImage})` }}>
      <header className="header">
        <div className="logo-container">
          <Icon name="fireflink_platform_logo" height={30} width={30} color="var(--base-bg-color)" />
          <div className="logo-text">
            <Typography className="logo-brand" fontWeight='semi-bold'>FIRELINK</Typography>
            <Typography className="logo-product" fontWeight='semi-bold'>DEVICE FARM</Typography>
          </div>
        </div>
      </header>

      <main className="main-content">
        <Typography className="main-heading" fontSize={40} fontWeight="medium" style={{ textAlign: 'center' }}>
          Your Device Farm <br className="mobile-break" /> session is ready for<br />testing.
        </Typography>
        <Typography className="sub-text" fontSize={16} fontWeight="medium">
          Enter the application URL to begin your manual execution.
        </Typography>

        <div className="toolbar-section">
          <div className="toolbar-header">
            <Icon name="minimize_tree" color="var(--base-bg-color)" height={20} width={20} />
            <Typography fontSize={20} fontWeight="medium">Using the session toolbar, you can:</Typography>
          </div>

          <div className="toolbar-actions">
            <div className="action-card">
              <div className="icon-wrapper">
                <Icon name="screenshot_icon" height={25} width={25} />
              </div>
              <Typography>Take Screenshot</Typography>
            </div>

            <div className="action-card">
              <div className="icon-wrapper">
                <Icon name="video_record_icon" height={25} width={25} />
              </div>
              <Typography >Record Video</Typography>
            </div>

            <div className="action-card">
              <div className="icon-wrapper">
                <Icon name="test_gallary_icon" height={25} width={25} />
              </div>
              <Typography>Preview screenshots and video</Typography>
            </div>

            <div className="action-card mobile-only">
              <div className="icon-wrapper">
                <Icon name="app_actions_icon" height={25} width={25} />
              </div>
              <Typography >App Controls</Typography>
            </div>
          </div>
        </div>
      </main >
    </div >
  );
}

export default App;
