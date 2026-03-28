import { StyleSheet, Platform } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f4f6f8",
    width: "100%",
    maxWidth: 500,
    alignSelf: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },

  inputRow: {
    flexDirection: "row",
    marginBottom: 15,
  },

  input: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: Platform.OS === "web" ? 12 : 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#d0d0d0",
    fontSize: 16,
  },

  addBtn: {
    backgroundColor: "#007bff",
    marginLeft: 10,
    paddingHorizontal: 18,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },

  addText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 16,
  },

  taskItem: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2, // Android shadow
  },

  taskText: {
    fontSize: 16,
    color: "#333",
    flex: 1,
  },

  deleteText: {
    fontSize: 18,
    marginLeft: 10,
  },
});

export default styles;
