//RNFS
import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'

function Testimonio(props) {
  return (
    <View style={styles.testimonios}>
      <View style={styles.imagenview}>
        <Image style={styles.image} source={props.imagen}/>
      </View>
      <View style={styles.infoview}>
        <View style={styles.agrupartexto}>
          <Text style={styles.stylebold}>{props.nombre}</Text>
          <Text style={styles.text2}>{props.pais}</Text>
        </View>
        <View style={styles.agrupartexto}>
          <Text style={styles.text2}>{props.cargo}</Text>
          <Text style={styles.stylebold}>{props.empresa}</Text>
        </View>
        <Text style={styles.text1}>{props.testimonio}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({

  imagenview: {
    flex: 1,
    alignSelf: 'center',
  },
  infoview: {
    flex: 2,
    alignSelf:'center',

  },
  agrupartexto: {
    flexDirection: 'row',
    textAlign: 'center',
    justifyContent: 'center',
    paddingBlockEnd: 10,
  },
  testimonios: {
    flex: 1,
    backgroundColor: '#ffffffff',
    flexDirection: 'row',
    minHeight: 250,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.32,
    shadowRadius: 5.46,
    elevation: 9,
    paddingBlockEnd: 10,
  },
    image: {
    width:'100%',
    height:250,
  },
  stylebold: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  text1: {
    fontSize: 15,
    fontWeight: 'normal',
    alignSelf: 'center',
    padding: 10,
    textAlign: 'justify',
  },
  text2: {
    fontSize: 15,
    fontWeight: 'normal',
  },
})

export default Testimonio;