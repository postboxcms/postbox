import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { useWebCSS, useAuth } from '@app/hooks';
import {
  getWebsiteLogo,
  getWebsiteName,
  getWebsiteStatus,
  getWebsiteTitle,
  getWebsiteTheme,
  updateSettings,
} from '@modules/settings/reducers/site';
import { getThemeCollection } from '@modules/settings/reducers/platform';

import IOSSwitch from '@ui/components/elements/IOSSwitch';
import Title from '@ui/components/elements/Title';
import Input from '@ui/components/elements/Input';
import SaveButton from '@ui/components/elements/SaveButton';
import ImageUploader from '@ui/components/ImageUploader';
import Panel from '@ui/components/Panel';
import Form from '@ui/components/Form';
import Grid from '@ui/components/elements/Grid';
import Tabs from '@ui/components/elements/Tabs';

const Body = (props) => {
  const [title, setTitle] = React.useState('');
  const [name, setName] = React.useState('');
  const [isProductionReady, setIsProductionReady] = React.useState(false);
  const [image, setImage] = React.useState(null);
  const [selectedTheme, setSelectedTheme] = React.useState(null);
  const [activeTab, setActiveTab] = React.useState('general');

  const websiteLogo = useSelector(getWebsiteLogo);
  const websiteName = useSelector(getWebsiteName);
  const websiteTitle = useSelector(getWebsiteTitle);
  const websiteStatus = useSelector(getWebsiteStatus);
  const websiteTheme = useSelector(getWebsiteTheme);
  const websiteAvailableThemes = useSelector(getThemeCollection);

  const { token } = useAuth();
  const dispatch = useDispatch();
  const classes = useWebCSS();
  const pageIcon = 'gear';

  const getThemes = () => {
    return websiteAvailableThemes || [];
  };

  const saveSettings = (event) => {
    event.preventDefault();
    const data = new FormData();
    data.append('token', token);
    data.append('endpoint', 'settings');
    const settings = [
      {
        property: 'name',
        value: name,
        type: 'string',
      },
      {
        property: 'title',
        value: title,
        type: 'string',
      },
      {
        property: 'isProductionReady',
        value: Number(isProductionReady),
        type: 'string',
      },
      {
        property: 'siteLogo',
        value: image,
        type: 'file',
      },
      {
        property: 'theme',
        value: selectedTheme,
        type: 'string',
      },
    ];

    settings.forEach((item) => {
      if (item.value || item.property === 'isProductionReady') {
        data.append(item.property, item.value);
      }
    });
    // Handle form submission
    dispatch(updateSettings(data));
  };

  React.useEffect(() => {
    setName(websiteName);
    setTitle(websiteTitle);
    setIsProductionReady(websiteStatus);
    setSelectedTheme(websiteTheme);
  }, []);

  const tabs = [{ key: 'general', label: 'General', icon: 'fa-hammer' }];

  return (
    <React.Fragment>
      <div className={`${classes.heading} ${classes.header}`}>
        <Title icon={pageIcon}>{props['title'] ? props['title'] : props['name']}</Title>
      </div>
      <Panel style={{ padding: '16px', margin: 'auto' }} className={classes.panel}>
        <Form onSubmit={saveSettings}>
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

          {activeTab === 'general' && (
            <>
              <Grid container spacing={6} maxWidth="600px" className="my-4">
                {/* Website Name */}
                <Grid item xs={12} container alignItems="center">
                  <Grid item xs={12} sm={3} self-center style={{ paddingRight: '5px' }}>
                    <p className="m-0 text-right sm:text-right text-slate-600 font-medium leading-none">
                      Website Name
                    </p>
                  </Grid>
                  <Grid item xs={12} sm={9} self-center style={{ paddingLeft: '5px' }}>
                    <Input
                      name="name"
                      fullWidth
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </Grid>
                </Grid>

                {/* Website Title */}
                <Grid item xs={12} container alignItems="center">
                  <Grid item xs={12} sm={3} self-center style={{ paddingRight: '5px' }}>
                    <p className="m-0 text-right sm:text-right text-slate-600 font-medium leading-none">
                      Website Title
                    </p>
                  </Grid>
                  <Grid item xs={12} sm={9} self-center style={{ paddingLeft: '5px' }}>
                    <Input
                      name="title"
                      fullWidth
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </Grid>
                </Grid>

                {/* Website Live? */}
                <Grid item xs={12} container alignItems="center">
                  <Grid item xs={12} sm={3} self-center style={{ paddingRight: '5px' }}>
                    <p className="m-0 text-right sm:text-right text-slate-600 font-medium leading-none">
                      Website Live?
                    </p>
                  </Grid>
                  <Grid item xs={12} sm={9} self-center style={{ paddingLeft: '5px' }}>
                    <IOSSwitch
                      checked={isProductionReady}
                      onChange={(e) => setIsProductionReady(e.target.checked)}
                    />
                  </Grid>
                </Grid>

                {/* Website theme */}
                <Grid item xs={12} container alignItems="center">
                  <Grid item xs={12} sm={3} self-center style={{ paddingRight: '5px' }}>
                    <p className="m-0 text-right sm:text-right text-slate-600 font-medium leading-none">
                      Website theme
                    </p>
                  </Grid>
                  <Grid item xs={12} sm={9} self-center style={{ paddingLeft: '5px' }}>
                    <Input
                      name="theme"
                      type="dropdown"
                      value={selectedTheme}
                      defaultValue={selectedTheme}
                      onChange={(e) => {
                        setSelectedTheme(e.target.value);
                      }}
                      options={getThemes()}
                      fullWidth
                    />
                  </Grid>
                </Grid>

                {/* Website logo */}
                <Grid item xs={12} container alignItems="center">
                  <Grid item xs={12} sm={3} self-center style={{ paddingRight: '5px' }}>
                    <p className="m-0 text-right sm:text-right text-slate-600 font-medium leading-none">
                      Website logo
                    </p>
                  </Grid>
                  <Grid item xs={12} sm={9} self-center style={{ paddingLeft: '5px' }}>
                    <ImageUploader
                      placeholder={'/uploads/settings/' + websiteLogo}
                      uploadImage={(file) => setImage(file)}
                    />
                  </Grid>
                </Grid>

                {/* Save Button */}
                <Grid item xs={12} sm={12} container justifyContent="center" alignItems="center">
                  <Grid item sm={3}></Grid>
                  <Grid item sm={9}>
                    <SaveButton />
                  </Grid>
                </Grid>
              </Grid>
            </>
          )}
        </Form>
      </Panel>
    </React.Fragment>
  );
};

export default Body;
