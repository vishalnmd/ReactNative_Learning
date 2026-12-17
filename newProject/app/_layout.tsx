import { FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "../global.css";

const properties = [
  {id:"1",title:"Modern villa",city:"Mumbai",price:"1.5Cr"},
  {id:"2",title:"Modern villa",city:"Mumbai",price:"1.5Cr"},
  {id:"3",title:"Modern villa",city:"Mumbai",price:"1.5Cr"},
];

export default function RootLayout() {

  return (
    <SafeAreaProvider className="flex-1 bg-gray-700 p-4">
      <View style={{padding:36}}>
        <Text>hello to endo's app</Text>

        <TextInput placeholder="Type here"
        style={{borderColor:"#000",
          padding:10,
          backgroundColor:"#999",
          borderRadius:10
        }}/>

        <TouchableOpacity
        style={{
          borderColor:"#000",
          borderRadius:10,
          backgroundColor:"#9999",
          padding:10,
          marginTop:5
        }}
        onPress={()=>{alert("Button clicked!")}}>
          <Text> click me!</Text>
        </TouchableOpacity>

      </View>

      <FlatList
          data={properties} 
          keyExtractor={(item)=>item.id}
          contentContainerStyle={{padding:16}}
          renderItem={({item})=>(
            <View>
            <Text style={{color:"#0000"}}>{item.title}</Text>
            <Text style={{color:"#0000"}}>{item.city}</Text>
            <Text style={{color:"#0000"}}>{item.price}</Text>
          </View>
  )}/>
    </SafeAreaProvider>
  );
}