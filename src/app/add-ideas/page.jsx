'use client'
import { Button, FieldError, Input, Label, ListBox, TextArea, TextField, Select, Card } from '@heroui/react';
import Image from 'next/image';
import React from 'react';
import think from '@/app/assets/think.png'

const AddIdeas =  () => {
    const onSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const addideas = Object.fromEntries(formData.entries());
        console.log(addideas);

       const res = await fetch('http://localhost:5000/idea', {
            method: "POST",
            headers: {
                'content-type': "application/json"
            },
            body: JSON.stringify(addideas)
        } )
        const data = await res.json()
        console.log(data)
    }
    return (
        <div className=''>

            <div className='hero bg-[#FFF8F0] shadow-2xl rounded-2xl mb-8 mt-6 '>
                <div className='hero-content flex-col lg:flex-row-reverse items-center lg:gap-40'>
                    <div>
                        <Image
                            src={think}
                            alt='think'
                            width={200}
                            height={200}
                        />
                    </div>
                    <div className='max-w-xl'>
                        <h1 className='text-3xl text-[#4B2E2B] font-bold'>Add Your Startup Idea</h1>
                        <p className='font-semibold text-[#C08552] py-6'>Have an innovative startup concept?
                            <br />Share it with the community and inspire future
                            entrepreneurs
                        </p>
                    </div>
                </div>
            </div>

            <Card className='p-5 max-w-7xl mx-auto bg-[#FFF8F0]'>
                <form  onSubmit={onSubmit} className="p-10 space-y-8">
                   
                    <h1 className='text-2xl text-[#4B2E2B] font-bold'>Idea Information</h1>

                    <div className='flex  flex-col gap-4'>
                        {/* Idea Titel */}
                        <div className="md:col-span-2 shadow-xl">
                            <TextField name="Idea Titel" isRequired>
                                <Label className='text-[#4B2E2B]'>Idea Titel</Label>
                                <Input placeholder="Enter Your Idea Name" className="rounded-2xl" />
                                <FieldError />
                            </TextField>
                        </div>

                        <div className='flex  flex-col  gap-4 '>
                            {/* Short Description */}
                            <div className="flex flex-col gap-2 shadow-xl">
                                <TextField name="Short Description" isRequired>
                                <Label htmlFor="textarea-rows-3" className='text-[#4B2E2B]'>Short Description</Label>
                                <TextArea
                                    aria-label="Short feedback"
                                    id="textarea-rows-3"
                                    placeholder="Write a Short Description"
                                    rows={2}
                                />
                                <FieldError/>
                                </TextField>
                            </div>

                            {/* Detailed Description */}
                            <div className="flex flex-col gap-2 shadow-xl">
                                 <TextField name="Detailed Description" isRequired>
                                <Label htmlFor="textarea-rows-6" className='text-[#4B2E2B]'>Detailed Description</Label>
                                <TextArea
                                    aria-label="Detailed notes"
                                    id="textarea-rows-6"
                                    placeholder="Write a Detailed Description"
                                    rows={6}
                                    style={{ resize: "vertical" }}
                                />
                                 <FieldError/>
                                </TextField>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-2 gap-8 pt-4">
                            {/* Category */}
                            <div className='shadow-xl'>
                                <Select
                                    name="category"
                                    isRequired
                                    className="w-full"
                                    placeholder="Select category"
                                >
                                    <Label className='text-[#4B2E2B]'>Category</Label>
                                    <Select.Trigger className="rounded-2xl">
                                        <Select.Value />
                                        <Select.Indicator />
                                    </Select.Trigger>
                                    <Select.Popover>
                                        <ListBox>
                                            <ListBox.Item id="Beach" textValue="Beach">
                                                Tech
                                                <ListBox.ItemIndicator />
                                            </ListBox.Item>
                                            <ListBox.Item id="Mountain" textValue="Mountain">
                                                Health
                                                <ListBox.ItemIndicator />
                                            </ListBox.Item>
                                            <ListBox.Item id="City" textValue="City">
                                                AI
                                                <ListBox.ItemIndicator />
                                            </ListBox.Item>
                                            <ListBox.Item id="Adventure" textValue="Adventure">
                                                Education
                                                <ListBox.ItemIndicator />
                                            </ListBox.Item>
                                            <ListBox.Item id="Cultural" textValue="Cultural">
                                                etc
                                                <ListBox.ItemIndicator />
                                            </ListBox.Item>
                                        </ListBox>
                                    </Select.Popover>
                                </Select>
                            </div>



                            {/* Target Audience */}
                            <div className="md:col-span-2 shadow-xl">
                                <TextField name="Target Audience" isRequired>
                                    <Label className='text-[#4B2E2B]'>Target Audience</Label>
                                    <Input
                                        placeholder="Who is your target"
                                        className="rounded-2xl"
                                    />
                                    <FieldError />
                                </TextField>
                            </div>

                            {/*Problem Statement */}
                            <div className="md:col-span-2 shadow-xl">
                                <TextField name="Problem Statement" isRequired>
                                    <Label className='text-[#4B2E2B]'>Problem Statement</Label>
                                    <TextArea
                                        placeholder="Write your Problem Statement"
                                        className="rounded-3xl"
                                        rows={3}
                                    />
                                    <FieldError />
                                </TextField>
                            </div>

                            <div className="md:col-span-2 shadow-xl">
                                <TextField name="Problem  Solution" isRequired>
                                    <Label className='text-[#4B2E2B]'>Problem  Solution</Label>
                                    <TextArea
                                        placeholder="Write your Problem  Solution"
                                        className="rounded-3xl"
                                        rows={3}
                                    />
                                    <FieldError />
                                </TextField>
                            </div>
                        </div>
                    </div>

                    <div>
                        {/* Image URL - Removed preview */}
                        <div className="md:col-span-2 shadow-xl">
                            <TextField name="imageUrl" isRequired>
                                <Label className='text-[#4B2E2B]'>Image URL</Label>
                                <Input
                                    type="url"
                                    placeholder="https://example.com/bali-paradise.jpg"
                                    className="rounded-2xl"
                                />
                                <FieldError />
                            </TextField>
                        </div>
                    </div>

                    {/* Buttons */}

                    <div className='flex flex-row gap-2'>
                        <Button
                            type="submit"
                            variant="outline"
                            // isLoading={isPending}
                            className=" rounded-none w-full bg-[#4B2E2B] text-white"
                        >
                            {/* {isPending ? "Adding Package..." : "Add Travel Package"} */} Cancal
                        </Button>

                        <Button
                            type="submit"
                            variant="outline"
                            // isLoading={isPending}
                            className=" rounded-none w-full bg-[#4B2E2B] text-white"
                        >
                            {/* {isPending ? "Adding Package..." : "Add Travel Package"} */} Save
                        </Button>
                    </div>
                </form>
            </Card>

        </div>
    );
};

export default AddIdeas;