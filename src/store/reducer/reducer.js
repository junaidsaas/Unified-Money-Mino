const INITIAL_STATE = {
  showLoginScreen: false,
  app_data: {
    app_name: 'Unified Money Minds',
    app_title: 'Unified Money Minds - WEBO Software Solution',
    logo_h: 'logo.png',
    logo_h_w: 'product-logopsd-h-w.png',
    logo_v: 'product-logopsd-v.png',
    logo_v_w: 'product-logopsd-v-w.png',
    logo_icon: 'fav.png',
    blockHTML: '<h1>Blocked</h1>',
    blockStatus: false,
    maintenanceHTML: '<h1>Maintenance</h1>',
    maintenanceStatus: false,
    version: '1.0',

  },
  developedByRouteName: 'developedBy',
  company_data: {
    name: 'Unified Money Minds',
    webLink: 'http://www.unifiedmoneymino.com/',
    webDomain: 'www.unifiedmoneymino.com',
    logo: 'logo.png',
    accentColor1: '#a51e23',
    accentColor2: '#f1b51a',
  },
  brand: {
    name: 'Webo Software Solutions',
    url: 'http://webosoftwaresolutions.com/',
    url_contact_us: 'http://webosoftwaresolutions.com/contact-us',
    url_about_us: 'http://webosoftwaresolutions.com/about-us',
    logo: 'brand-logo.png',
    logo_w: 'brand-logo-w.png',
    icon: 'brand-ico.png',
    dev_name: 'Kashif Fazal',
    dev_url: 'http://webosoftwaresolutions.com/kashiffazal'
  },

  /*Other app values*/
  ud: {},
  sideNavMenu: null,
  notify_ticket_list: {},
  notify_ticket_count: '',
  notify_gift_list: {},
  notify_gift_count: ''
}

export default (states = INITIAL_STATE, action) => {
  var res = { ...states };
  res[action.type] = action.payload;
  return (res ? res : states);
}
