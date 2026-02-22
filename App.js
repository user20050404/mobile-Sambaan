import React, { useRef, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ImageBackground,
  Linking,
  Animated,
  Dimensions
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// Your PHP variables converted to JavaScript constants
const NAME = "LAISA SAMBAAN";
const HERO_DESCRIPTION = "I'm an Information Technology student at the University of Science and Technology of Southern Philippines with a passion for creating beautiful, functional digital experiences. I combine graphic design principles with web development skills to build visually engaging and user-friendly websites. I'm driven by the challenge of turning creative ideas into interactive realities.";

const ABOUT_INTRO = "Hi, I'm Elaiza Jeane Sambaan, an Information Technology student at the University of Science and Technology of Southern Philippines. I'm passionate about the intersection of design and technology—where creativity meets code.";

const ABOUT_JOURNEY = "My journey in IT led me to discover two things I truly love: graphic design and web development. I believe that great websites aren't just functional—they should be visually compelling and provide seamless user experiences. Whether I'm designing a logo, crafting a user interface, or writing clean code to bring a design to life, I approach every project with attention to detail and a commitment to quality.";

const ABOUT_LEARNING = "I'm constantly learning new tools and techniques to improve my craft, from design software like Adobe Creative Suite and Figma to web technologies like HTML, CSS, JavaScript, and modern frameworks.";

// Social Media Links (empty for now)
const SOCIAL_MEDIA = {
  facebook: '',
  instagram: '',
  email: ''
};

export default function App() {
  const [menuVisible, setMenuVisible] = useState(false);
  const scrollViewRef = useRef(null);
  const scrollY = useRef(new Animated.Value(0)).current;

  // Header animation based on scroll
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0.3, 0.5],
    extrapolate: 'clamp'
  });

  const headerHeight = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [70, 60],
    extrapolate: 'clamp'
  });

  const scrollToSection = (section) => {
    setMenuVisible(false);
    let yOffset = 0;
    
    if (section === 'hero') yOffset = 0;
    else if (section === 'about') yOffset = height;
    else if (section === 'contact') yOffset = height * 2;
    
    scrollViewRef.current?.scrollTo({ y: yOffset, animated: true });
  };

  const openLink = (url, type) => {
    if (url) {
      Linking.openURL(url);
    } else {
      alert(`${type} link not available`);
    }
  };

  const MenuToggle = () => (
    <TouchableOpacity 
      style={styles.menuToggle}
      onPress={() => setMenuVisible(!menuVisible)}
    >
      <View style={[styles.menuBar, menuVisible && styles.menuBarActive1]} />
      <View style={[styles.menuBar, menuVisible && styles.menuBarActive2]} />
      <View style={[styles.menuBar, menuVisible && styles.menuBarActive3]} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <Animated.View style={[styles.header, { 
        opacity: headerOpacity,
        height: headerHeight,
        backgroundColor: menuVisible ? 'rgba(245, 235, 220, 0.5)' : 'rgba(245, 235, 220, 0.3)'
      }]}>
        <View style={styles.headerContainer}>
          <Text style={styles.logo}>LAISA</Text>
          {!menuVisible && <MenuToggle />}
        </View>
      </Animated.View>

      {/* Mobile Menu */}
      {menuVisible && (
        <View style={styles.mobileMenu}>
          <View style={styles.mobileMenuHeader}>
            <Text style={styles.mobileMenuLogo}>LAISA</Text>
            <MenuToggle />
          </View>
          <View style={styles.mobileMenuItems}>
            <TouchableOpacity onPress={() => scrollToSection('hero')} style={styles.mobileMenuItem}>
              <Text style={styles.mobileMenuItemText}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => scrollToSection('about')} style={styles.mobileMenuItem}>
              <Text style={styles.mobileMenuItemText}>About</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => scrollToSection('contact')} style={styles.mobileMenuItem}>
              <Text style={styles.mobileMenuItemText}>Contact</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Main Scrollable Content */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
      >
        {/* Hero Section */}
        <ImageBackground
          source={require('./assets/home.png')}
          style={styles.section}
          resizeMode="cover"
        >
          <View style={styles.heroContent}>
            <Text style={styles.heroName}>{NAME}</Text>
            <View style={styles.heroDescriptionContainer}>
              <Text style={styles.heroDescription}>{HERO_DESCRIPTION}</Text>
            </View>
            
            <View style={styles.socialIcons}>
              <TouchableOpacity 
                style={[styles.socialIcon, styles.facebook]}
                onPress={() => openLink(SOCIAL_MEDIA.facebook, 'Facebook')}
              >
                <Ionicons name="logo-facebook" size={24} color="white" />
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.socialIcon, styles.instagram]}
                onPress={() => openLink(SOCIAL_MEDIA.instagram, 'Instagram')}
              >
                <Ionicons name="logo-instagram" size={24} color="white" />
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.socialIcon, styles.email]}
                onPress={() => openLink(SOCIAL_MEDIA.email, 'Email')}
              >
                <Ionicons name="mail" size={24} color="white" />
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>

        {/* About Section */}
        <ImageBackground
          source={require('./assets/aboutme.png')}
          style={styles.section}
          resizeMode="cover"
        >
          <View style={styles.aboutContainer}>
            <View style={styles.aboutLeft}>
              <Text style={styles.aboutTitle}>
                ABOUT <Text style={styles.aboutTitleSpan}>ME</Text>
              </Text>
            </View>
            
            <LinearGradient
              colors={['rgba(30, 50, 80, 0.7)', 'rgba(30, 50, 80, 0.8)']}
              style={styles.aboutRight}
            >
              <Text style={styles.aboutText}>{ABOUT_INTRO}</Text>
              <Text style={styles.aboutText}>{ABOUT_JOURNEY}</Text>
              <Text style={styles.aboutText}>{ABOUT_LEARNING}</Text>
            </LinearGradient>
          </View>
        </ImageBackground>

        {/* Footer Section */}
        <LinearGradient
          colors={['#B69680', '#B69680', '#C9C5B1']}
          style={styles.footerSection}
        >
          <View style={styles.footerContainer}>
            <View style={styles.footerAbout}>
              <Text style={styles.footerTitle}>Laisa Sambaan</Text>
              <Text style={styles.footerText}>
                Passionate about creating beautiful digital experiences through the intersection of design and development. Let's build something amazing together.
              </Text>
              <View style={styles.footerSocial}>
                <TouchableOpacity 
                  style={styles.footerSocialIcon}
                  onPress={() => openLink(SOCIAL_MEDIA.facebook, 'Facebook')}
                >
                  <Ionicons name="logo-facebook" size={20} color="white" />
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.footerSocialIcon}
                  onPress={() => openLink(SOCIAL_MEDIA.instagram, 'Instagram')}
                >
                  <Ionicons name="logo-instagram" size={20} color="white" />
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.footerSocialIcon}
                  onPress={() => openLink(SOCIAL_MEDIA.email, 'Email')}
                >
                  <Ionicons name="mail" size={20} color="white" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.footerLinks}>
              <Text style={styles.footerSubtitle}>Quick Links</Text>
              <TouchableOpacity onPress={() => scrollToSection('hero')}>
                <Text style={styles.footerLink}>Home</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => scrollToSection('about')}>
                <Text style={styles.footerLink}>About</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => scrollToSection('contact')}>
                <Text style={styles.footerLink}>Contact</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.footerContact}>
              <Text style={styles.footerSubtitle}>Get In Touch</Text>
              <Text style={styles.footerText}>
                <Text style={styles.footerStrong}>Email:</Text>{'\n'}
                <Text onPress={() => Linking.openURL('mailto:laisasambaan05@gmail.com')} style={styles.footerEmail}>
                  laisasambaan05@gmail.com
                </Text>
              </Text>
              <Text style={styles.footerText}>
                <Text style={styles.footerStrong}>Location:</Text>{'\n'}
                843, Zone 4 Bonbon CDOC 9000
              </Text>
            </View>
          </View>

          <View style={styles.footerBottom}>
            <Text style={styles.footerBottomText}>
              © 2026 Laisa Sambaan. All rights reserved. Designed with passion.
            </Text>
          </View>
        </LinearGradient>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    width: width,
    height: height,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    paddingHorizontal: 20,
    justifyContent: 'center',
    backgroundColor: 'rgba(245, 235, 220, 0.3)',
    backdropFilter: 'blur(10px)',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  logo: {
    fontFamily: 'System',
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4a4a4a',
  },
  menuToggle: {
    width: 30,
    height: 30,
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: 5,
  },
  menuBar: {
    width: 25,
    height: 3,
    backgroundColor: '#4a4a4a',
    borderRadius: 3,
  },
  menuBarActive1: {
    transform: [{ rotate: '45deg' }, { translateY: 8 }],
  },
  menuBarActive2: {
    opacity: 0,
  },
  menuBarActive3: {
    transform: [{ rotate: '-45deg' }, { translateY: -8 }],
  },
  mobileMenu: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(245, 235, 220, 0.5)',
    backdropFilter: 'blur(20px)',
    zIndex: 999,
    paddingTop: 50,
  },
  mobileMenuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  mobileMenuLogo: {
    fontFamily: 'System',
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4a4a4a',
  },
  mobileMenuItems: {
    alignItems: 'center',
    paddingTop: 50,
  },
  mobileMenuItem: {
    paddingVertical: 15,
  },
  mobileMenuItemText: {
    fontSize: 18,
    color: '#4a4a4a',
    fontWeight: '500',
  },
  heroContent: {
    paddingHorizontal: 20,
    width: '100%',
  },
  heroName: {
    fontFamily: 'System',
    fontSize: 45,
    fontWeight: 'bold',
    color: '#8B2F2F',
    marginBottom: 30,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  heroDescriptionContainer: {
    backgroundColor: 'rgba(173, 216, 230, 0.15)',
    backdropFilter: 'blur(8px)',
    padding: 20,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: 'rgba(173, 216, 230, 0.4)',
    marginBottom: 30,
  },
  heroDescription: {
    fontSize: 14,
    lineHeight: 22,
    color: 'white',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  socialIcons: {
    flexDirection: 'row',
    gap: 15,
  },
  socialIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  facebook: {
    backgroundColor: '#1877f2',
  },
  instagram: {
    backgroundColor: '#e4405f',
  },
  email: {
    backgroundColor: '#333',
  },
  aboutContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    width: '100%',
  },
  aboutLeft: {
    marginBottom: 40,
  },
  aboutTitle: {
    fontFamily: 'System',
    fontSize: 70,
    fontWeight: 'bold',
    color: '#e8e8e8',
  },
  aboutTitleSpan: {
    color: '#8B2F2F',
  },
  aboutRight: {
    padding: 30,
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#8B2F2F',
  },
  aboutText: {
    color: 'white',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 15,
    textAlign: 'justify',
  },
  footerSection: {
    width: width,
    minHeight: height,
    paddingHorizontal: 20,
    paddingVertical: 40,
    justifyContent: 'center',
  },
  footerContainer: {
    flex: 1,
  },
  footerAbout: {
    marginBottom: 30,
  },
  footerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#e8e8e8',
    marginBottom: 15,
  },
  footerText: {
    fontSize: 14,
    lineHeight: 22,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 20,
  },
  footerSocial: {
    flexDirection: 'row',
    gap: 12,
  },
  footerSocialIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerLinks: {
    marginBottom: 30,
  },
  footerSubtitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e8e8e8',
    marginBottom: 20,
  },
  footerLink: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 12,
  },
  footerContact: {
    marginBottom: 30,
  },
  footerStrong: {
    fontWeight: 'bold',
    color: 'white',
  },
  footerEmail: {
    color: 'rgba(255,255,255,0.9)',
    textDecorationLine: 'underline',
  },
  footerBottom: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
    paddingTop: 20,
    alignItems: 'center',
  },
  footerBottomText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
});