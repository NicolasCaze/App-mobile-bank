import { Colors } from '@/constants/Colors';
import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native";

export default function TransfertScreen() {
    return (
            <LinearGradient
              colors={[Colors.gradient.start, Colors.gradient.middle, Colors.gradient.end]}
              style={{ flex: 1 }}
            >
              <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <Text>Transfert</Text>
        </View>
            </LinearGradient>
        
    );
}