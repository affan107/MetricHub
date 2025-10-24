import { useTheme } from "@mui/material";
import { ResponsiveChoropleth } from "@nivo/geo";
import { geoFeatures } from "../data/mockGeoFeatures.jsx";
import { tokens } from "../theme";
import { mockGeographyData as data } from "../data/mockData.jsx";

const GeographyChart = ({ isDashboard = false }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <ResponsiveChoropleth
      data={data}
      features={geoFeatures.features}
      theme={{
        axis: {
          domain: { line: { stroke: colors.grey[100] } },
          legend: { text: { fill: colors.grey[100] } },
          ticks: {
            line: { stroke: colors.grey[100], strokeWidth: 1 },
            text: { fill: colors.grey[100] },
          },
        },
        legends: { text: { fill: colors.grey[100] } },
      }}
      colors="nivo" // Use a predefined color scheme or provide a custom array
      margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
      domain={[0, 1000000]}
      unknownColor="#666666"
      label="properties.name"
      value="value"
      valueFormat=".2s"
      projectionType="mercator"
      projectionScale={isDashboard ? 40 : 150}
      projectionTranslation={isDashboard ? [0.49, 0.6] : [0.5, 0.5]}
      projectionRotation={[0, 0, 0]}
      borderWidth={1.5}
      borderColor="#ffffff"
      fillColor={(feature) => feature.properties.fillColor || "#cccccc"}
      legends={
        !isDashboard
          ? [
              {
                anchor: "bottom-left",
                direction: "column",
                justify: true,
                translateX: 20,
                translateY: -100,
                itemsSpacing: 0,
                itemWidth: 94,
                itemHeight: 18,
                itemDirection: "left-to-right",
                itemTextColor: colors.grey[100],
                symbolSize: 18,
                effects: [
                  {
                    on: "hover",
                    style: { itemTextColor: "#ffffff", itemOpacity: 1 },
                  },
                ],
              },
            ]
          : undefined
      }
      layers={["graticule", "features"]}
      enableGraticule={true}
      graticuleLineColor="#dddddd"
      graticuleLineWidth={0.5} 
      role="application"
      isInteractive={true} // Enables interactivity
      match={(feature) => true} // Matches all features by default
      onClick={(feature, event) => console.log("Clicked:", feature)}
      onMouseEnter={(feature, event) => console.log("Mouse enter:", feature)}
      onMouseLeave={(feature, event) => console.log("Mouse leave:", feature)}
      onMouseMove={(feature, event) => console.log("Mouse move:", feature)}
    />
  );
};

export default GeographyChart;
