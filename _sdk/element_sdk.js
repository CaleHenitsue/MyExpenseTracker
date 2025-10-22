// Mock element_sdk.js using localStorage for config
window.elementSdk = {
  config: JSON.parse(localStorage.getItem("appConfig") || "{}"),
  async init(options) {
    this.defaultConfig = options.defaultConfig;
    this.render = options.render;
    this.mapToCapabilities = options.mapToCapabilities;
    this.mapToEditPanelValues = options.mapToEditPanelValues;

    // Merge default config with stored config
    this.config = { ...this.defaultConfig, ...this.config };
    localStorage.setItem("appConfig", JSON.stringify(this.config));

    // Call render with current config
    if (this.render) {
      await this.render(this.config);
    }
    return { isOk: true };
  },
  setConfig(newConfig) {
    this.config = { ...this.config, ...newConfig };
    localStorage.setItem("appConfig", JSON.stringify(this.config));
    if (this.render) {
      this.render(this.config);
    }
  },
};
