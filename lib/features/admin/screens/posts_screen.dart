import 'package:amazon_clone/features/admin/screens/add_products_screen.dart';
import 'package:flutter/material.dart';

class PostsScreen extends StatefulWidget {
  const PostsScreen({super.key});

  @override
  State<PostsScreen> createState() => _PostsScreenState();
}

class _PostsScreenState extends State<PostsScreen> {
  void navigateToAddProductScreen() {
    Navigator.pushNamed(context, AddProductsScreen.routeName);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: Text("PRODUCTS"),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: navigateToAddProductScreen,
        child: const Icon(Icons.add),
        tooltip: "Add A Product",
      ),
      floatingActionButtonLocation: FloatingActionButtonLocation.centerFloat,
    );
  }
}
