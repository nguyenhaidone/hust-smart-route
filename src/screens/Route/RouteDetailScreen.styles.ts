import { StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../../constants/colors';

const SCREEN_HEIGHT = Dimensions.get('window').height;

export const styles = StyleSheet.create({
  // ===== CONTAINER & LOADING =====
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: COLORS.gray,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: 24,
  },
  errorText: {
    fontSize: 16,
    color: COLORS.gray,
    marginBottom: 20,
  },

  // ===== BUTTONS =====
  backButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
  backButtonTop: {
    position: 'absolute',
    top: 50,
    left: 16,
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  backButtonTopText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '600',
  },

  // ===== MAP =====
  map: {
    flex: 1,
  },

  // ===== MARKERS =====
  markerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  markerText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },

  // ===== DIRECTIONS LOADER =====
  directionsLoader: {
    position: 'absolute',
    top: 120,
    alignSelf: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  directionsLoaderText: {
    marginLeft: 8,
    fontSize: 13,
    color: COLORS.white,
    fontWeight: '600',
  },

  // ===== DRAWER =====
  drawer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 20,
  },
  drawerHandleContainer: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  drawerHandleBar: {
    width: 50,
    height: 5,
    backgroundColor: COLORS.border,
    borderRadius: 3,
  },

  // ===== DRAWER HEADER =====
  drawerHeader: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: COLORS.backgroundGray,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  drawerHeaderTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  drawerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.primary,
    flex: 1,
  },
  drawerBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  drawerBadgeText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: 'bold',
  },
  drawerHeaderBottom: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  infoIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.black,
  },
  infoDivider: {
    width: 1,
    height: 20,
    backgroundColor: COLORS.border,
    marginHorizontal: 12,
  },

  // ===== DRAWER CONTENT =====
  drawerContent: {
    flex: 1,
  },
  drawerContentContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  drawerBottomPadding: {
    height: 30,
  },

  // ===== STEP CARD =====
  stepCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginBottom: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: 'relative',
  },
  stepCardSelected: {
    borderColor: COLORS.primary,
    borderWidth: 3,
    shadowOpacity: 0.2,
    elevation: 6,
    backgroundColor: COLORS.secondary + '10',
  },
  stepNumberContainer: {
    position: 'absolute',
    top: 12,
    left: 12,
    zIndex: 10,
  },
  stepNumberBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  stepNumberText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  stepContent: {
    marginLeft: 60,
  },
  stepCustomerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 10,
  },
  stepAddressRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  stepAddressIcon: {
    fontSize: 16,
    marginRight: 8,
    marginTop: 2,
  },
  stepAddress: {
    flex: 1,
    fontSize: 15,
    color: COLORS.gray,
    lineHeight: 22,
  },
  stepDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  stepDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  stepDetailIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  stepDetailText: {
    fontSize: 14,
    color: COLORS.gray,
    fontWeight: '500',
  },
  stepFooter: {
    marginTop: 8,
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.white,
  },
});
