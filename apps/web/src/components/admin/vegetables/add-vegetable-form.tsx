import { useNavigate } from "@tanstack/react-router";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  ListBox,
  NumberField,
  Select,
  TextArea,
  TextField,
  toast,
} from "@heroui/react";
import { z } from "zod";
import { PLANT_PARTS } from "@vegelivery/domain";

import { PhotoDropzone } from "./photo-dropzone";
import { useMutation } from "@tanstack/react-query";
import type { FormEvent } from "react";

const addVegetableSchema = z.object({
  name: z
    .string("Name is required.")
    .trim()
    .min(2, "Minimum 2 characters required.")
    .max(60, "No more than 60 characters."),
  description: z
    .string("Description is required.")
    .trim()
    .min(20, "Atleast 20 characters long.")
    .max(200, "Too long for a description."),
  pricePerKg: z.coerce
    .number("Enter a valid number.")
    .positive("Price must be greater than 0."),
  photo: z
    .file()
    .mime(
      ["image/png", "image/jpeg", "image/webp"],
      "Image file must be png, jpeg or webp.",
    )
    .max(5 * 1024 * 1024, "File size must not exceed 5MB.")
    .optional(),
});

export function AddVegetableForm() {
  const navigate = useNavigate();

  const goToVegetables = () => {
    void navigate({ to: "/admin/vegetables" });
  };

  const addVegetableMutation = useMutation({
    mutationFn: async (data: FormData) => {
      return await fetch("/api/vegetables", {
        method: "POST",
        body: data,
      });
    },
    onSuccess: () => {
      toast("Vegetable added");
    },
    onError: () => {
      console.error("Error");
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    // const formDataObj = Object.fromEntries(formData.entries());

    const { success, error } = addVegetableSchema.safeParse(formData);

    if (!success) {
      console.error("Error:", error.message);
      return;
    }

    addVegetableMutation.mutate(formData);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <Button
            isIconOnly
            aria-label="Back to vegetables"
            size="sm"
            variant="tertiary"
            onPress={goToVegetables}
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} className="size-4" />
          </Button>
          <h1 className="text-2xl font-semibold tracking-tight">
            Add vegetable
          </h1>
        </div>
        <p className="text-sm text-muted">
          Add a new vegetable with its pricing and a photo to the catalog.
        </p>
      </div>

      <div className="flex max-w-3xl flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold tracking-tight">
            Vegetable details
          </h2>
          <p className="text-sm text-muted">
            All fields are required unless marked optional.
          </p>
        </div>

        <Form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <TextField
            isRequired
            maxLength={60}
            minLength={2}
            name="name"
            validate={(value) => {
              if (value.trim().length < 2) {
                return "Enter a vegetable name.";
              }

              return null;
            }}
          >
            <Label>Name</Label>
            <Input placeholder="e.g. Tomato" />
            <FieldError />
          </TextField>

          <TextField
            isRequired
            maxLength={500}
            minLength={10}
            name="description"
            validate={(value) => {
              if (value.trim().length < 10) {
                return "Description must be at least 10 characters.";
              }

              return null;
            }}
          >
            <Label>Description</Label>
            <TextArea
              placeholder="Describe the vegetable, its taste, and how it is used."
              rows={4}
            />
            <Description>Between 10 and 500 characters.</Description>
            <FieldError />
          </TextField>

          <div className="grid gap-5 sm:grid-cols-2">
            <Select
              isRequired
              className="w-full"
              name="plantPart"
              placeholder="Select a plant part"
            >
              <Label>Plant part</Label>
              <Select.Trigger>
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Popover>
                <ListBox>
                  {PLANT_PARTS.map((part) => (
                    <ListBox.Item
                      key={part.id}
                      id={part.id}
                      textValue={part.name}
                    >
                      {part.name}
                      <ListBox.ItemIndicator />
                    </ListBox.Item>
                  ))}
                </ListBox>
              </Select.Popover>
              <Description>
                The botanical part of the plant that is harvested.
              </Description>
              <FieldError />
            </Select>

            <NumberField
              isRequired
              className="w-full"
              formatOptions={{ style: "currency", currency: "INR" }}
              minValue={0.01}
              name="pricePerKg"
              step={0.01}
            >
              <Label>Price per kg</Label>
              <NumberField.Group>
                <NumberField.DecrementButton />
                <NumberField.Input placeholder="0.00" />
                <NumberField.IncrementButton />
              </NumberField.Group>
              <Description>Price in INR for one kilogram.</Description>
              <FieldError />
            </NumberField>
          </div>

          <PhotoDropzone name="photo" />

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="tertiary" onPress={goToVegetables}>
              Cancel
            </Button>
            <Button type="submit">
              <HugeiconsIcon icon={Add01Icon} className="size-4" />
              Add vegetable
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
}
