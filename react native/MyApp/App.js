//View Component
//The View component is a fundamental core component in React Native that serves as a building block for creating user interraces
//It functions as a container that supports layout using flexbox,styling ,touch handiling and accessibility controls
import { View } from "react-native";

export default function App() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "cyan",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View style={{ width: 200, height: 200, backgroundColor: "red" }} />
    </View>
  );
}