const themeConfig = {
  token: {
    colorPrimary: "#6C5CE7",
    colorInfo: "#6C5CE7",
    colorSuccess: "#00B894",
    colorWarning: "#FDCB6E",
    colorError: "#FF7675",
    colorText: "#2D3436",
    colorTextSecondary: "#636E72",
    colorBgContainer: "#FFFFFF",
    colorBgLayout: "#F8F9FE",
    borderRadius: 8,
    borderRadiusLG: 16,
    fontFamily: "Inter, -apple-system, sans-serif"
  },
  components: {
    Button: {
      borderRadius: 8,
      controlHeight: 40,
      primaryShadow: "none"
    },
    Card: {
      borderRadiusLG: 16
    },
    Table: {
      headerBg: "#F5F4FF",
      headerColor: "#2D3436",
      borderColor: "rgba(108, 92, 231, 0.15)"
    },
    Modal: {
      borderRadiusLG: 16,
      headerBg: "#FFFFFF",
      contentBg: "#FFFFFF"
    },
    Input: {
      borderRadius: 8,
      activeBorderColor: "#6C5CE7",
      hoverBorderColor: "#6C5CE7"
    },
    Select: {
      borderRadius: 8
    }
  }
};

export default themeConfig;
