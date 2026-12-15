import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload } from "lucide-react";
import React, { useState } from "react";
import RichTextEditor from "../RichTextEditor";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ProductAdd = () => {
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [benefits, setBenefits] = useState("");
  const [usags, setUsags] = useState("");

  return (
    <div className="flex flex-col space-y-5">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Add New Product</CardTitle>
          <CardDescription className="text-sm">
            Create a new product with all the necessary information
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Main Layout */}

      <div className="grid grid-cols-2 gap-5">
        {/* LEFT SIDE */}
        <div className="flex flex-col space-y-5">
          {/* Basic Info */}
          <Card className="border-gray-400">
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="title">Product Title *</Label>
                  <Input id="title" placeholder="Enter Product Title" />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="slug">Product Slug</Label>
                  <Input id="slug" />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="description">Short Description</Label>
                  <Input id="description" />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="brand">Brand</Label>
                  <Select value="" onValueChange="">
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select an item" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="item1">Item 1</SelectItem>
                        <SelectItem value="item2">Item 2</SelectItem>
                        <SelectItem value="item3">Item 3</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="desc">Description</Label>
                  <RichTextEditor
                    value={description}
                    onChange={setDescription}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="ing">Ingredients</Label>
                  <RichTextEditor
                    value={ingredients}
                    onChange={setIngredients}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="uses">Usage</Label>
                  <RichTextEditor value={usags} onChange={setUsags} />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="ben">Benefits</Label>
                  <RichTextEditor value={benefits} onChange={setBenefits} />
                </div>
              </div>
            </CardContent></Card>


        <Card className="border-gray-400">
            <CardHeader>
              <CardTitle>Category & Tags</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="category">Category*</Label>
                  <Select value="" onValueChange="">
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select an Category" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="Category1">Category 1</SelectItem>
                        <SelectItem value="Category">Category 2</SelectItem>
                        <SelectItem value="Category3">Category 3</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="sub">Sub-Category*</Label>
                  <Select value="" onValueChange="">
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select an Sub-Category" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="Sub-Category1">Sub-Category 1</SelectItem>
                        <SelectItem value="Sub-Category2">Sub-Category 2</SelectItem>
                        <SelectItem value="Sub-Category3">Sub-Category 3</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="tags">Product Tags</Label>

                  <div className="flex flex-col">
                    <Input
                      id="tags"
                      placeholder="eg: protein,whey,fitness,muscle"
                    />
                    <p className="text-xs text-gray-400">
                      Use comma ( , ) to separate tags
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pricing */}
          <Card className="border-gray-400">
            <CardHeader>
              <CardTitle>Pricing & Units</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="bg-gray-100 p-5 border border-gray-400 rounded-md flex flex-col gap-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="unit">Unit*</Label>
                    <Input
                      id="unit"
                      placeholder="eg: 1Kg, 500g"
                      className="bg-white"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="price">Price (₹)</Label>
                    <Input
                      id="price"
                      type="number"
                      placeholder="0.00"
                      className="bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="discount">Discount (%)</Label>
                    <Input
                      id="discount"
                      type="number"
                      placeholder="00"
                      className="bg-white"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="final">Final Price (₹)</Label>
                    <Input
                      id="final"
                      type="number"
                      placeholder="0.00"
                      className="bg-white"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col space-y-5">
          
          {/* Image Upload */}
          <div className="bg-white border border-gray-400 p-4 rounded-md">
            <div className="flex items-center gap-2 mb-3 font-medium">
              <Upload size={18} />
              <span>Product Images (0/10)</span>
            </div>

            <div className="border-2 border-dashed border-gray-400 rounded-md p-6 flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-50">
              <Upload size={28} className="mb-2" />
              <p className="text-sm">Upload featured image</p>
              <p className="text-sm">PNG, JPG, GIF up to 10 images</p>
            </div>
          </div>

          {/* Product Details */}
          <Card className="border-gray-400">
            <CardHeader>
              <CardTitle>Product Details</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="stock">Stock *</Label>
                  <Input id="stock" type="number" placeholder="eg: 5" />
                </div>

                <div className="grid grid-cols-2 gap-5">
                  {[
                    { id: "trending", label: "Trending" },
                    { id: "bestseller", label: "Bestseller" },
                    { id: "launch", label: "New Launch" },
                    { id: "saver", label: "Super Saver" },
                  ].map((item) => (
                    <FieldGroup key={item.id} className="mx-auto w-56">
                      <Field orientation="horizontal">
                        <Checkbox
                          id={item.id}
                          name={item.id}
                          className="size-6"
                        />
                        <FieldLabel htmlFor={item.id}>{item.label}</FieldLabel>
                      </Field>
                    </FieldGroup>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Policy */}
          <Card className="border-gray-400">
            <CardHeader>
              <CardTitle>Return Policy</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="flex flex-col gap-6">
                <FieldGroup className="mx-auto w-64">
                  <Field orientation="horizontal">
                    <Checkbox id="returnable" className="size-6" />
                    <FieldLabel htmlFor="returnable">
                      Product is returnable
                    </FieldLabel>
                  </Field>
                </FieldGroup>

                <div className="grid gap-2">
                  <Label htmlFor="returnNotes">Return Policy Notes</Label>
                  <Textarea id="returnNotes" className="h-24" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>

      <Card>
        <CardHeader>
          <CardAction>
            <div className="flex gap-5">
              <Button className="p-7 cursor-pointer" variant="outline">
                Reset Form
              </Button>
              <Button className="p-7 cursor-pointer bg-blue-500 hover:bg-blue-600">
                Create Product
              </Button>
            </div>
          </CardAction>
        </CardHeader>
      </Card>
    </div>
  );
};

export default ProductAdd;
