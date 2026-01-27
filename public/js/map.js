
      maptilersdk.config.apiKey = '0Pb9Eb7ohhS2d2mXzUZG';
      const map = new maptilersdk.Map({
        container: 'map', //container ID
        style: maptilersdk.MapStyle.STREETS, //style URL
        center: [83.0684,24.6850],  // starting postion [ len, lat]
        zoom:9, // starting zoom
      });
