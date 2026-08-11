import React, { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import databaseService from "../../appwrite/config";
import Input from "../Input";
import Button from "../Button/Button";
import RTE from "../RTE";

const PostForm = ({ post }) => {
    const {
        register,
        handleSubmit,
        setValue,
        control,
        watch,
        getValues,
    } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        },
    });

    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);

    const submit = async (data) => {
        // Edit existing post
        if (post) {
            const file = data.image?.[0]
                ? await databaseService.uploadFile(data.image[0])
                : null;

            if (file) {
                await databaseService.deleteFile(post.featuredImage);
            }

            const dbPost = await databaseService.updatePost(post.$id, {
                ...data,
                featuredImage: file ? file.$id : post.featuredImage,
            });

            if (dbPost) {
                navigate(`/post/${dbPost.$id}`);
            }
        }

        // Create new post
        else {
            const file = await databaseService.uploadFile(data.image[0]);

            if (file) {
                const fileId = file.$id;
                data.featuredImage = fileId;

                const dbPost = await databaseService.createPost({
                    ...data,
                    userId: userData.$id,
                });

                if (dbPost) {
                    navigate(`/post/${dbPost.$id}`);
                }
            }
        }
    };

    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string") {
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s/g, "-");
        }

        return "";
    }, []);

    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue(
                    "slug",
                    slugTransform(value.title),
                    { shouldValidate: true }
                );
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, [watch, setValue, slugTransform]);

    const labelStyle = {
        fontFamily: "var(--font-main)",
        fontWeight: 700,
        fontSize: "0.75rem",
        textTransform: "uppercase",
        letterSpacing: "0.1em",
        color: "var(--color-charcoal)",
        display: "block",
        marginBottom: "0.4rem",
    };

    const inputStyle = {
        width: "100%",
        backgroundColor: "var(--color-cream)",
        border: "2px solid var(--color-cream-border)",
        color: "var(--color-charcoal)",
        fontFamily: "var(--font-main)",
        fontSize: "0.95rem",
        padding: "0.65rem 1rem",
        outline: "none",
        transition: "border-color 0.2s, box-shadow 0.2s",
        marginBottom: "1.25rem",
        display: "block",
    };

    return (
        <div
            className="w-full"
            style={{
                backgroundColor: "var(--color-cream)",
                fontFamily: "var(--font-main)",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Geometric accent */}
            <div
                className="hidden sm:block"
                style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: 120,
                    height: 120,
                    borderBottom: "60px solid transparent",
                    borderRight:
                        "120px solid rgba(217,80,48,0.06)",
                    pointerEvents: "none",
                }}
            />

            <form
                onSubmit={handleSubmit(submit)}
                className="
                    relative
                    z-[1]
                    flex
                    flex-col
                    gap-6
                    p-4
                    sm:p-6
                    lg:flex-row
                    lg:gap-8
                    lg:p-8
                "
            >
                {/* =========================
                    LEFT COLUMN
                ========================== */}
                <div className="w-full lg:w-2/3">

                    {/* Title */}
                    <label style={labelStyle}>
                        Title :
                    </label>

                    <Input
                        placeholder="Title"
                        style={inputStyle}
                        {...register("title", { required: true })}
                    />

                    {/* Slug */}
                    <label style={labelStyle}>
                        Slug :
                    </label>

                    <Input
                        placeholder="Slug"
                        style={inputStyle}
                        {...register("slug", { required: true })}
                        onInput={(e) => {
                            setValue(
                                "slug",
                                slugTransform(e.currentTarget.value),
                                {
                                    shouldValidate: true,
                                }
                            );
                        }}
                    />

                    {/* Content */}
                    <label style={labelStyle}>
                        Content
                    </label>

                    <div
                        className="mm-rte-wrapper w-full"
                        style={{
                            border:
                                "2px solid var(--color-cream-border)",
                            overflow: "hidden",
                        }}
                    >
                        <RTE
                            name="content"
                            control={control}
                            defaultValue={getValues("content")}
                        />
                    </div>
                </div>

                {/* =========================
                    RIGHT SIDEBAR
                ========================== */}
                <div className="w-full lg:w-1/3">

                    <div
                        className="
                            w-full
                            p-4
                            sm:p-5
                            lg:sticky
                            lg:top-4
                            lg:p-6
                        "
                        style={{
                            backgroundColor:
                                "var(--color-cream-dark)",
                            border:
                                "2px solid var(--color-cream-border)",
                        }}
                    >
                        {/* Featured Image */}
                        <label style={labelStyle}>
                            Featured Image :
                        </label>

                        <input
                            type="file"
                            className="w-full"
                            style={{
                                ...inputStyle,
                                padding: "0.5rem",
                                cursor: "pointer",
                                fontSize: "0.82rem",
                            }}
                            accept="image/png, image/jpg, image/jpeg, image/gif"
                            {...register("image", {
                                required: !post,
                            })}
                        />

                        {/* Existing image */}
                        {post && (
                            <div
                                className="w-full"
                                style={{
                                    marginBottom: "1.25rem",
                                    border:
                                        "2px solid var(--color-cream-border)",
                                    overflow: "hidden",
                                }}
                            >
                                <img
                                    src={databaseService.getFilePreview(
                                        post.featuredImage
                                    )}
                                    alt={post.title}
                                    className="
                                        block
                                        w-full
                                        h-auto
                                        max-h-[350px]
                                        object-cover
                                    "
                                    style={{
                                        opacity: 0.7,
                                        mixBlendMode: "luminosity",
                                    }}
                                />
                            </div>
                        )}

                        {/* Status */}
                        <label style={labelStyle}>
                            Status
                        </label>

                        <select
                            className="w-full"
                            style={{
                                ...inputStyle,
                                cursor: "pointer",
                                backgroundImage:
                                    'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'8\' viewBox=\'0 0 12 8\'%3E%3Cpath d=\'M1 1l5 5 5-5\' stroke=\'%232c2a27\' strokeWidth=\'2\' fill=\'none\'/%3E%3C/svg%3E")',
                                backgroundRepeat: "no-repeat",
                                backgroundPosition:
                                    "right 0.75rem center",
                                paddingRight: "2.25rem",
                                appearance: "none",
                            }}
                            {...register("status", {
                                required: true,
                            })}
                        >
                            <option value="active">
                                active
                            </option>

                            <option value="inactive">
                                inactive
                            </option>
                        </select>

                        {/* Submit */}
                        <Button
                            type="submit"
                            className="w-full"
                            style={{
                                width: "100%",
                                padding: "0.85rem 1.5rem",
                                backgroundColor: post
                                    ? "var(--color-sage)"
                                    : "var(--color-terracotta)",
                                color: "var(--color-cream)",
                                fontFamily: "var(--font-main)",
                                fontWeight: 800,
                                fontSize: "0.88rem",
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                border: `2px solid ${post
                                        ? "var(--color-sage)"
                                        : "var(--color-terracotta)"
                                    }`,
                                cursor: "pointer",
                                transition:
                                    "background-color 0.2s",
                                marginTop: "0.25rem",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor =
                                    post
                                        ? "var(--color-sage-dark)"
                                        : "var(--color-terracotta-dark)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor =
                                    post
                                        ? "var(--color-sage)"
                                        : "var(--color-terracotta)";
                            }}
                        >
                            {post ? "Update" : "Submit"}
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default PostForm;