self.__BUILD_MANIFEST = {
  "__rewrites": {
    "afterFiles": [
      {
        "source": "/apple-touch-icon.png",
        "destination": "/apple-icon.png"
      },
      {
        "source": "/apple-touch-icon-precomposed.png",
        "destination": "/apple-icon.png"
      }
    ],
    "beforeFiles": [
      {
        "source": "/maple-detective-static/_next/:path+",
        "destination": "/_next/:path+"
      }
    ],
    "fallback": []
  },
  "sortedPages": [
    "/_app",
    "/_error"
  ]
};self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()